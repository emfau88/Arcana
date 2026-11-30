package com.energycrafted.personaloracle.dev;

import androidx.annotation.NonNull;
import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClient.BillingResponseCode;
import com.android.billingclient.api.BillingClient.ProductType;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.PurchasesUpdatedListener;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryPurchasesParams;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * The ARCANA Edition through Google Play Billing (V08.3, MONETIZATION_CONCEPT §3, option A).
 *
 * One product, a one-time purchase. Two calls:
 * - getState: is buying possible here (with the price Play reports) and is the Edition owned.
 * - buy: opens the purchase sheet of Google Play and reports how it ended.
 *
 * Everything runs through the Play Store app on the device; this plugin sends nothing itself and
 * the app keeps no INTERNET permission. Without Play services every call answers "not available"
 * and nothing fails. A purchase is acknowledged as soon as Play reports it as paid, otherwise
 * Google refunds it after three days.
 */
@CapacitorPlugin(name = "Billing")
public class BillingPlugin extends Plugin implements PurchasesUpdatedListener {

    /** Product id of the Edition in the Play Console (one-time product). */
    static final String EDITION = "arcana_edition";

    private BillingClient client;
    private ProductDetails details;
    private PluginCall pendingBuy;
    private final List<Runnable> waiting = new ArrayList<>();
    private boolean connecting = false;

    private interface Ready {
        void run(boolean ok);
    }

    private synchronized void connect(Ready then) {
        try {
            if (client == null) {
                client = BillingClient.newBuilder(getContext())
                    .setListener(this)
                    .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
                    .enableAutoServiceReconnection()
                    .build();
            }
            if (client.isReady()) {
                then.run(true);
                return;
            }
            waiting.add(() -> then.run(client != null && client.isReady()));
            if (connecting) return;
            connecting = true;
            client.startConnection(new BillingClientStateListener() {
                @Override
                public void onBillingSetupFinished(@NonNull BillingResult result) {
                    flush();
                }

                @Override
                public void onBillingServiceDisconnected() {
                    flush();
                }
            });
        } catch (RuntimeException e) {
            // No Play services, a blocked store or an old Play Store app: nothing can be bought here.
            connecting = false;
            then.run(false);
        }
    }

    private void flush() {
        List<Runnable> run;
        synchronized (this) {
            connecting = false;
            run = new ArrayList<>(waiting);
            waiting.clear();
        }
        for (Runnable r : run) r.run();
    }

    private static JSObject state(boolean available, String price, boolean owned, boolean pending, boolean verified) {
        JSObject out = new JSObject();
        out.put("available", available);
        out.put("price", price == null ? JSObject.NULL : price);
        out.put("owned", owned);
        out.put("pending", pending);
        // verified: Play answered the question "is it owned". False: the caller keeps its last known state.
        out.put("verified", verified);
        return out;
    }

    @PluginMethod
    public void getState(PluginCall call) {
        connect(ok -> {
            if (!ok) {
                call.resolve(state(false, null, false, false, false));
                return;
            }
            QueryProductDetailsParams params = QueryProductDetailsParams.newBuilder()
                .setProductList(Collections.singletonList(
                    QueryProductDetailsParams.Product.newBuilder().setProductId(EDITION).setProductType(ProductType.INAPP).build()))
                .build();
            client.queryProductDetailsAsync(params, (result, found) -> {
                String price = null;
                if (result.getResponseCode() == BillingResponseCode.OK) {
                    for (ProductDetails d : found.getProductDetailsList()) {
                        if (!EDITION.equals(d.getProductId())) continue;
                        ProductDetails.OneTimePurchaseOfferDetails offer = d.getOneTimePurchaseOfferDetails();
                        if (offer != null) {
                            details = d;
                            price = offer.getFormattedPrice();
                        }
                    }
                }
                final String shown = price;
                client.queryPurchasesAsync(
                    QueryPurchasesParams.newBuilder().setProductType(ProductType.INAPP).build(),
                    (r, purchases) -> {
                        if (r.getResponseCode() != BillingResponseCode.OK) {
                            call.resolve(state(shown != null, shown, false, false, false));
                            return;
                        }
                        boolean owned = false;
                        boolean pending = false;
                        for (Purchase p : purchases) {
                            if (!p.getProducts().contains(EDITION)) continue;
                            if (p.getPurchaseState() == Purchase.PurchaseState.PURCHASED) {
                                owned = true;
                                acknowledge(p);
                            } else if (p.getPurchaseState() == Purchase.PurchaseState.PENDING) {
                                pending = true;
                            }
                        }
                        call.resolve(state(shown != null, shown, owned, pending, true));
                    });
            });
        });
    }

    @PluginMethod
    public void buy(PluginCall call) {
        connect(ok -> {
            if (!ok || details == null || getActivity() == null) {
                call.resolve(result("failed"));
                return;
            }
            synchronized (this) {
                if (pendingBuy != null) {
                    call.resolve(result("failed"));
                    return;
                }
                pendingBuy = call;
            }
            BillingFlowParams params = BillingFlowParams.newBuilder()
                .setProductDetailsParamsList(Collections.singletonList(
                    BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(details).build()))
                .build();
            BillingResult launched = client.launchBillingFlow(getActivity(), params);
            int code = launched.getResponseCode();
            if (code == BillingResponseCode.ITEM_ALREADY_OWNED) finishBuy("purchased");
            else if (code != BillingResponseCode.OK) finishBuy("failed");
        });
    }

    @Override
    public void onPurchasesUpdated(@NonNull BillingResult result, List<Purchase> purchases) {
        int code = result.getResponseCode();
        if (code == BillingResponseCode.USER_CANCELED) {
            finishBuy("cancelled");
            return;
        }
        if (code == BillingResponseCode.ITEM_ALREADY_OWNED) {
            finishBuy("purchased");
            return;
        }
        if (code != BillingResponseCode.OK || purchases == null) {
            finishBuy("failed");
            return;
        }
        String outcome = "failed";
        for (Purchase p : purchases) {
            if (!p.getProducts().contains(EDITION)) continue;
            if (p.getPurchaseState() == Purchase.PurchaseState.PURCHASED) {
                acknowledge(p);
                outcome = "purchased";
            } else if (p.getPurchaseState() == Purchase.PurchaseState.PENDING && !"purchased".equals(outcome)) {
                outcome = "pending";
            }
        }
        finishBuy(outcome);
        // A pending purchase that completes later arrives here without a waiting call: tell the app.
        if ("purchased".equals(outcome)) notifyListeners("purchased", new JSObject());
    }

    private void acknowledge(Purchase p) {
        if (p.isAcknowledged() || client == null) return;
        client.acknowledgePurchase(
            AcknowledgePurchaseParams.newBuilder().setPurchaseToken(p.getPurchaseToken()).build(),
            r -> { /* Not acknowledged (offline): the next getState tries again within the three days. */ });
    }

    private static JSObject result(String value) {
        JSObject out = new JSObject();
        out.put("result", value);
        return out;
    }

    private void finishBuy(String outcome) {
        PluginCall call;
        synchronized (this) {
            call = pendingBuy;
            pendingBuy = null;
        }
        if (call != null) call.resolve(result(outcome));
    }

    @Override
    protected void handleOnDestroy() {
        if (client != null) {
            try {
                client.endConnection();
            } catch (RuntimeException ignored) {
                // Already gone.
            }
            client = null;
        }
        super.handleOnDestroy();
    }
}
