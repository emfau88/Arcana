package com.energycrafted.personaloracle.dev;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.provider.DocumentsContract;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/**
 * Backup file (V07.3, IA section 5.7, E19): opens the system "save as" dialog and writes the file
 * to the place the person picks. The Storage Access Framework needs no storage permission, and the
 * app only ever sees the one document the person created.
 */
@CapacitorPlugin(name = "BackupFile")
public class BackupFilePlugin extends Plugin {

    /**
     * While the system dialog is open, the file text waits in the app's own private cache, not in
     * the call's options: Capacitor writes those into the activity's saved state when the dialog
     * covers the app, and a backup of a few megabytes is larger than Android allows there
     * (TransactionTooLargeException, found with 1,000 entries per store on the emulator). The cache
     * file also survives when Android ends the app while the dialog is open. It is removed as soon as
     * the dialog returns, whether the person saved or cancelled.
     */
    private File pendingFile() {
        return new File(getContext().getCacheDir(), "backup-pending.json");
    }

    @PluginMethod
    public void save(PluginCall call) {
        String name = call.getString("name");
        String text = call.getString("text");
        if (name == null || text == null) {
            call.reject("name and text are required");
            return;
        }
        try (OutputStream out = new FileOutputStream(pendingFile())) {
            out.write(text.getBytes(StandardCharsets.UTF_8));
        } catch (IOException e) {
            pendingFile().delete();
            call.reject("Could not prepare the backup file", e);
            return;
        }
        call.getData().remove("text");
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("application/json");
        intent.putExtra(Intent.EXTRA_TITLE, name);
        startActivityForResult(call, intent, "onSaveResult");
    }

    @ActivityCallback
    private void onSaveResult(PluginCall call, ActivityResult result) {
        File pending = pendingFile();
        try {
            if (call == null) return;
            Intent data = result.getData();
            Uri uri = data == null ? null : data.getData();
            JSObject ret = new JSObject();
            if (result.getResultCode() != Activity.RESULT_OK || uri == null) {
                ret.put("saved", false);
                call.resolve(ret);
                return;
            }
            if (!pending.exists()) {
                // Nothing to write: remove the empty document the dialog created again.
                try {
                    DocumentsContract.deleteDocument(getContext().getContentResolver(), uri);
                } catch (Exception ignored) {
                    // The provider may not allow deleting; an empty file then stays behind.
                }
                call.reject("The backup text is no longer available");
                return;
            }
            // "wt": an existing file the person chose to replace is truncated, not partly overwritten.
            try (
                InputStream in = new FileInputStream(pending);
                OutputStream out = getContext().getContentResolver().openOutputStream(uri, "wt")
            ) {
                if (out == null) throw new IOException("No output stream");
                byte[] buffer = new byte[64 * 1024];
                for (int n; (n = in.read(buffer)) > 0; ) out.write(buffer, 0, n);
                ret.put("saved", true);
                call.resolve(ret);
            } catch (Exception e) {
                call.reject("Could not write the backup file", e);
            }
        } finally {
            pending.delete();
        }
    }
}
