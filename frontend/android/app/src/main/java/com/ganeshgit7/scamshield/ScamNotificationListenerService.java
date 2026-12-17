package com.ganeshgit7.scamshield;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.Context;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Bundle;
import android.service.notification.NotificationListenerService;
import android.service.notification.StatusBarNotification;
import android.provider.Telephony;
import android.text.TextUtils;

import androidx.core.app.NotificationCompat;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.ArrayDeque;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public final class ScamNotificationListenerService extends NotificationListenerService {
    private static final String PREFS = "scamshield_alert_preferences";
    private static final String ENABLED_KEY = "monitoring_enabled";
    private static final String CHANNEL_ID = "scam_alerts";
    private static final int ALERT_ID = 7301;
    private static final int MAX_RECENT = 400;

    private static final Pattern LINK = Pattern.compile(
        "(?i)(?<![\\w@])(?:https?://|www\\.)[^\\s<>\\\"']+|(?<![\\w@])(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+[a-z]{2,}(?:/[^\\s<>\\\"']*)?"
    );
    private static final Pattern EMAIL = Pattern.compile(
        "(?i)[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}"
    );
    private static final Pattern LONG_NUMBER = Pattern.compile(
        "(?<!\\w)(?:\\+?\\d[\\s().-]*){6,}\\d(?!\\w)"
    );
    private static final Pattern PAYMENT_OR_ACCOUNT = Pattern.compile(
        "(?i)\\b(?:pay(?:ment)?|paid|transfer|upi|bank|account|refund|prize|fee|invoice|otp|kyc|blocked|verify|verification|debit|credit|card|wallet|cashback|money|transaction|loan|claim)\\b"
    );

    private final ExecutorService worker = Executors.newSingleThreadExecutor();
    private final Set<String> recentDigests = new HashSet<>();
    private final ArrayDeque<String> digestOrder = new ArrayDeque<>();

    @Override
    public void onNotificationPosted(StatusBarNotification statusBarNotification) {
        if (statusBarNotification == null || statusBarNotification.getPackageName() == null) return;
        String sourcePackage = statusBarNotification.getPackageName();
        if (getPackageName().equals(sourcePackage) || !isMonitoringEnabled() || !isAllowedSource(sourcePackage)) return;

        Notification notification = statusBarNotification.getNotification();
        if (notification == null || notification.extras == null) return;
        String originalText = notificationText(notification.extras);
        if (TextUtils.isEmpty(originalText) || !shouldAnalyze(originalText)) return;

        String normalizedForDuplicateCheck = originalText.trim().replaceAll("\\s+", " ");
        String digest = digest(sourcePackage + "\n" + normalizedForDuplicateCheck);
        if (digest == null || !rememberIfNew(digest)) return;

        String redactedText = redactOutsideLinks(originalText);
        if (TextUtils.isEmpty(redactedText)) return;
        worker.execute(() -> {
            if (isMonitoringEnabled()) analyzeAndAlert(redactedText);
        });
    }

    private boolean isMonitoringEnabled() {
        return getSharedPreferences(PREFS, MODE_PRIVATE).getBoolean(ENABLED_KEY, false);
    }

    private boolean isAllowedSource(String packageName) {
        if ("com.whatsapp".equals(packageName)) return true;
        String defaultSmsPackage = Telephony.Sms.getDefaultSmsPackage(this);
        return !TextUtils.isEmpty(defaultSmsPackage) && defaultSmsPackage.equals(packageName);
    }

    private String notificationText(Bundle extras) {
        CharSequence bigText = extras.getCharSequence(Notification.EXTRA_BIG_TEXT);
        if (!TextUtils.isEmpty(bigText)) return bigText.toString();

        CharSequence text = extras.getCharSequence(Notification.EXTRA_TEXT);
        if (!TextUtils.isEmpty(text)) return text.toString();

        CharSequence[] lines = extras.getCharSequenceArray(Notification.EXTRA_TEXT_LINES);
        if (lines == null || lines.length == 0) return "";
        StringBuilder combined = new StringBuilder();
        for (CharSequence line : lines) {
            if (TextUtils.isEmpty(line)) continue;
            if (combined.length() > 0) combined.append('\n');
            combined.append(line);
        }
        return combined.toString();
    }

    private boolean shouldAnalyze(String text) {
        return LINK.matcher(text).find() || PAYMENT_OR_ACCOUNT.matcher(text).find();
    }

    private String redactOutsideLinks(String input) {
        Matcher matcher = LINK.matcher(input);
        StringBuilder output = new StringBuilder(input.length());
        int cursor = 0;
        while (matcher.find()) {
            output.append(redactTextSegment(input.substring(cursor, matcher.start())));
            output.append(matcher.group());
            cursor = matcher.end();
        }
        output.append(redactTextSegment(input.substring(cursor)));
        return output.toString();
    }

    private String redactTextSegment(String segment) {
        String withoutEmails = EMAIL.matcher(segment).replaceAll("[email]");
        return LONG_NUMBER.matcher(withoutEmails).replaceAll("000000");
    }

    private synchronized boolean rememberIfNew(String digest) {
        if (recentDigests.contains(digest)) return false;
        recentDigests.add(digest);
        digestOrder.addLast(digest);
        while (digestOrder.size() > MAX_RECENT) recentDigests.remove(digestOrder.removeFirst());
        return true;
    }

    private String digest(String value) {
        try {
            byte[] bytes = MessageDigest.getInstance("SHA-256").digest(value.getBytes(StandardCharsets.UTF_8));
            StringBuilder hex = new StringBuilder(bytes.length * 2);
            for (byte item : bytes) hex.append(String.format(Locale.ROOT, "%02x", item));
            return hex.toString();
        } catch (Exception ignored) {
            return null;
        }
    }

    private void analyzeAndAlert(String message) {
        HttpURLConnection connection = null;
        try {
            String endpoint = BuildConfig.ANALYZE_API_URL.replaceAll("/$", "") + "/api/analyze";
            URL url = new URL(endpoint);
            connection = (HttpURLConnection) url.openConnection();
            connection.setRequestMethod("POST");
            connection.setConnectTimeout(10000);
            connection.setReadTimeout(12000);
            connection.setDoOutput(true);
            connection.setRequestProperty("Content-Type", "application/json; charset=utf-8");

            JSONObject body = new JSONObject();
            body.put("type", "message");
            body.put("content", message);
            byte[] payload = body.toString().getBytes(StandardCharsets.UTF_8);
            try (OutputStream stream = connection.getOutputStream()) {
                stream.write(payload);
            }

            if (connection.getResponseCode() < 200 || connection.getResponseCode() >= 300) return;
            String responseBody = readResponse(connection.getInputStream());
            JSONObject result = new JSONObject(responseBody);
            if (!"HIGH".equalsIgnoreCase(result.optString("risk_level"))) return;

            JSONArray indicators = result.optJSONArray("indicators");
            String firstReason = "Review this message before opening links or sending money.";
            if (indicators != null && indicators.length() > 0 && indicators.optJSONObject(0) != null) {
                firstReason = indicators.optJSONObject(0).optString("reason", firstReason);
            }
            showAlert(firstReason);
        } catch (Exception ignored) {
            // Do not log notification contents or request/response bodies.
        } finally {
            if (connection != null) connection.disconnect();
        }
    }

    private String readResponse(InputStream input) throws Exception {
        StringBuilder result = new StringBuilder();
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(input, StandardCharsets.UTF_8))) {
            String line;
            while ((line = reader.readLine()) != null) result.append(line);
        }
        return result.toString();
    }

    private void showAlert(String reason) {
        if (!isMonitoringEnabled() || !hasNotificationPermission()) return;
        NotificationManager manager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (manager == null) return;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(CHANNEL_ID, "Scam alerts", NotificationManager.IMPORTANCE_HIGH);
            channel.setDescription("Alerts for high-risk links and payment requests found in supported notifications.");
            manager.createNotificationChannel(channel);
        }
        NotificationCompat.Builder alert = new NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_stat_scamshield)
            .setContentTitle("Possible scam")
            .setContentText(reason)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(reason))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setCategory(Notification.CATEGORY_ERROR)
            .setVisibility(NotificationCompat.VISIBILITY_PRIVATE)
            .setAutoCancel(true);
        manager.notify(ALERT_ID, alert.build());
    }

    private boolean hasNotificationPermission() {
        return Build.VERSION.SDK_INT < 33 || checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
    }

    @Override
    public void onDestroy() {
        worker.shutdownNow();
        recentDigests.clear();
        digestOrder.clear();
        super.onDestroy();
    }
}
