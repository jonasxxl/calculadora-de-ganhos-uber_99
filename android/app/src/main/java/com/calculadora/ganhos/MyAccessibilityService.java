package com.calculadora.ganhos;

import android.accessibilityservice.AccessibilityService;
import android.content.Intent;
import android.view.accessibility.AccessibilityEvent;
import android.view.accessibility.AccessibilityNodeInfo;
import android.util.Log;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class MyAccessibilityService extends AccessibilityService {
    private static final String TAG = "MyAccessibilityService";

    // Patterns for matching
    private final Pattern pricePattern = Pattern.compile("R\\$\\s?(\\d+[,.]\\d+)");
    private final Pattern kmPattern = Pattern.compile("(\\d+[,.]?\\d*)\\s?km");
    private final Pattern ratingPattern = Pattern.compile("(\\d[.,]\\d{1,2})\\s?★?");
    private final Pattern timePattern = Pattern.compile("(\\d+)\\s?(min|m)");

    @Override
    public void onAccessibilityEvent(AccessibilityEvent event) {
        if (event.getEventType() == AccessibilityEvent.TYPE_WINDOW_CONTENT_CHANGED ||
                event.getEventType() == AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED) {

            AccessibilityNodeInfo rootNode = getRootInActiveWindow();
            if (rootNode != null) {
                parseNode(rootNode);
                rootNode.recycle();
            }
        }
    }

    private void parseNode(AccessibilityNodeInfo node) {
        if (node == null)
            return;

        if (node.getText() != null) {
            String text = node.getText().toString();
            checkAndProcess(text);
        }

        for (int i = 0; i < node.getChildCount(); i++) {
            parseNode(node.getChild(i));
        }
    }

    private void checkAndProcess(String text) {
        // Simple heuristic for Uber/99 screens
        Matcher priceMatcher = pricePattern.matcher(text);
        if (priceMatcher.find()) {
            String price = priceMatcher.group(1).replace(",", ".");
            notifyTripUpdate("price", price);
        }

        Matcher kmMatcher = kmPattern.matcher(text);
        if (kmMatcher.find()) {
            String km = kmMatcher.group(1).replace(",", ".");
            notifyTripUpdate("km", km);
        }

        Matcher rateMatcher = ratingPattern.matcher(text);
        if (rateMatcher.find()) {
            String rating = rateMatcher.group(1).replace(",", ".");
            notifyTripUpdate("rating", rating);
        }

        Matcher timeMatcher = timePattern.matcher(text.toLowerCase());
        if (timeMatcher.find()) {
            String time = timeMatcher.group(1);
            notifyTripUpdate("time", time);
        }
    }

    private void notifyTripUpdate(String type, String value) {
        Intent intent = new Intent("com.calculadora.ganhos.TRIP_UPDATE");
        intent.putExtra("type", type);
        intent.putExtra("value", value);
        sendBroadcast(intent);
    }

    @Override
    public void onInterrupt() {
    }

    @Override
    protected void onServiceConnected() {
        super.onServiceConnected();
        Log.d(TAG, "Accessibility Service Connected");
    }
}
