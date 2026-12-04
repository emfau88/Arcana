package com.energycrafted.personaloracle.dev;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.play.core.review.ReviewManager;
import com.google.android.play.core.review.ReviewManagerFactory;

/**
 * Rating through Google Play (0.9.3).
 *
 * - state: was the app installed from Google Play? Only then a rating can be given.
 * - request: asks Google Play for its rating dialog. Play decides whether it appears and limits
 *   how often; the app never learns whether a rating was given.
 * - openStore: opens the app's entry in the Play Store app ("Rate ARCANA" in the settings).
 *
 * Everything runs through the Play Store app on the device. This plugin sends nothing itself and
 * the app keeps no INTERNET permission. Without Play every call ends quietly.
 */
@CapacitorPlugin(name = "Rating")
public class RatingPlugin extends Plugin {

    private static final String PLAY_STORE = "com.android.vending";

    private boolean fromPlay() {
        Context context = getContext();
        try {
            String installer;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                installer = context.getPackageManager().getInstallSourceInfo(context.getPackageName()).getInstallingPackageName();
            } else {
                installer = legacyInstaller(context);
            }
            return PLAY_STORE.equals(installer);
        } catch (Exception e) {
            return false;
        }
    }

    @SuppressWarnings("deprecation")
    private static String legacyInstaller(Context context) {
        return context.getPackageManager().getInstallerPackageName(context.getPackageName());
    }

    @PluginMethod
    public void state(PluginCall call) {
        JSObject out = new JSObject();
        out.put("store", fromPlay());
        call.resolve(out);
    }

    @PluginMethod
    public void request(PluginCall call) {
        Activity activity = getActivity();
        if (activity == null) {
            call.resolve();
            return;
        }
        try {
            ReviewManager manager = ReviewManagerFactory.create(getContext());
            manager.requestReviewFlow().addOnCompleteListener(asked -> {
                Activity current = getActivity();
                if (!asked.isSuccessful() || current == null) {
                    call.resolve();
                    return;
                }
                manager.launchReviewFlow(current, asked.getResult()).addOnCompleteListener(done -> call.resolve());
            });
        } catch (RuntimeException e) {
            // No Play services or an old Play Store app: there is no dialog here.
            call.resolve();
        }
    }

    @PluginMethod
    public void openStore(PluginCall call) {
        String id = getContext().getPackageName();
        Intent store = new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + id));
        store.setPackage(PLAY_STORE);
        store.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            getContext().startActivity(store);
        } catch (ActivityNotFoundException | SecurityException e) {
            // No Play Store app: nothing to open.
        }
        call.resolve();
    }
}
