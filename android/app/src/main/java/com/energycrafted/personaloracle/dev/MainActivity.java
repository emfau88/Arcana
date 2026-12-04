package com.energycrafted.personaloracle.dev;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        // The app's own plugins register before the bridge starts (V07.3: backup file).
        registerPlugin(BackupFilePlugin.class);
        // V08.3: the ARCANA Edition through Google Play Billing.
        registerPlugin(BillingPlugin.class);
        // 0.8.1: the ringer mode, so the sounds stay quiet on a silent phone.
        registerPlugin(RingerPlugin.class);
        // 0.9.3: the rating dialog of Google Play and the store entry.
        registerPlugin(RatingPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
