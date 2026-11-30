package com.energycrafted.personaloracle.dev;

import android.content.Context;
import android.media.AudioManager;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Ringer mode (0.8.1, D-97): tells the app whether the phone is set to silent or vibrate, so its
 * sounds stay quiet then. A WebView plays sound through the media volume and cannot see the ringer
 * switch on its own. Reading the mode needs no permission and changes nothing.
 */
@CapacitorPlugin(name = "Ringer")
public class RingerPlugin extends Plugin {

    @PluginMethod
    public void state(PluginCall call) {
        AudioManager audio = (AudioManager) getContext().getSystemService(Context.AUDIO_SERVICE);
        // Silent and vibrate both mean: no sounds. Without an audio service the app plays as usual.
        boolean silent = audio != null && audio.getRingerMode() != AudioManager.RINGER_MODE_NORMAL;
        JSObject result = new JSObject();
        result.put("silent", silent);
        call.resolve(result);
    }
}
