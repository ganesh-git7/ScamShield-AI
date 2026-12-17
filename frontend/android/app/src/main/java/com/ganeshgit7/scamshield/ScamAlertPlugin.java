package com.ganeshgit7.scamshield;

import android.Manifest;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.provider.Settings;

import androidx.core.app.NotificationManagerCompat;

import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

@CapacitorPlugin(
    name = "ScamAlert",
    permissions = {
        @Permission(alias = "notifications", strings = { Manifest.permission.POST_NOTIFICATIONS })
    }
)
public final class ScamAlertPlugin extends Plugin {
    private static final String PREFS = "scamshield_alert_preferences";
    private static final String ENABLED_KEY = "monitoring_enabled";

    @PluginMethod
    public void getState(PluginCall call) {
        JSObject state = new JSObject();
        state.put("enabled", getContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE).getBoolean(ENABLED_KEY, false));
        state.put("accessGranted", hasListenerAccess());
        state.put("notificationsAllowed", NotificationManagerCompat.from(getContext()).areNotificationsEnabled());
        call.resolve(state);
    }

    @PluginMethod
    public void enableAlerts(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 33 && getPermissionState("notifications") != PermissionState.GRANTED) {
            requestPermissionForAlias("notifications", call, "notificationPermissionResult");
            return;
        }
        enableAndOpenSettings(call);
    }

    @PermissionCallback
    private void notificationPermissionResult(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 33 && getPermissionState("notifications") != PermissionState.GRANTED) {
            call.reject("Notification permission is needed to show scam alerts.");
            return;
        }
        enableAndOpenSettings(call);
    }

    private void enableAndOpenSettings(PluginCall call) {
        getContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putBoolean(ENABLED_KEY, true).apply();
        try {
            if (!hasListenerAccess()) {
                Intent intent = new Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS);
                if (intent.resolveActivity(getContext().getPackageManager()) == null) {
                    call.reject("Android notification access settings are unavailable on this device.");
                    return;
                }
                getActivity().startActivity(intent);
            }
            call.resolve(state());
        } catch (Exception ignored) {
            call.reject("Could not open Android notification access settings.");
        }
    }

    @PluginMethod
    public void disableAlerts(PluginCall call) {
        getContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putBoolean(ENABLED_KEY, false).apply();
        call.resolve(state());
    }

    private JSObject state() {
        JSObject result = new JSObject();
        result.put("enabled", getContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE).getBoolean(ENABLED_KEY, false));
        result.put("accessGranted", hasListenerAccess());
        result.put("notificationsAllowed", NotificationManagerCompat.from(getContext()).areNotificationsEnabled());
        return result;
    }

    private boolean hasListenerAccess() {
        String enabled = Settings.Secure.getString(getContext().getContentResolver(), "enabled_notification_listeners");
        if (enabled == null) return false;
        ComponentName listener = new ComponentName(getContext(), ScamNotificationListenerService.class);
        for (String component : enabled.split(":")) {
            if (listener.flattenToString().equalsIgnoreCase(component)) return true;
        }
        return false;
    }
}
