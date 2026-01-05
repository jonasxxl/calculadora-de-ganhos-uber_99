package com.calculadora.ganhos;

import android.app.Service;
import android.content.Intent;
import android.graphics.PixelFormat;
import android.os.Build;
import android.os.IBinder;
import android.view.Gravity;
import android.view.LayoutInflater;
import android.view.MotionEvent;
import android.view.View;
import android.view.WindowManager;
import android.widget.Toast;

public class FloatingService extends Service {
    private WindowManager windowManager;
    private View floatingView;
    private boolean isExpanded = false;
    private WindowManager.LayoutParams params;

    private android.content.BroadcastReceiver tripReceiver;
    private double currentPrice = 0;
    private double currentKm = 0;
    private double currentTime = 0; // in minutes
    private String currentRating = "0.0";

    @Override
    public void onCreate() {
        super.onCreate();

        // 1. Start Foreground
        setupForeground();

        // 2. Setup Layout
        setupLayout();

        // 3. Setup Listeners
        setupListeners();

        // 4. Setup Broadcast Receiver for trip data
        setupBroadcastReceiver();
    }

    private void setupForeground() {
        String CHANNEL_ID = "floating_service_channel";
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            android.app.NotificationChannel channel = new android.app.NotificationChannel(
                    CHANNEL_ID,
                    "Calculadora Overlay",
                    android.app.NotificationManager.IMPORTANCE_LOW);
            getSystemService(android.app.NotificationManager.class).createNotificationChannel(channel);
        }

        android.app.Notification notification = new android.app.Notification.Builder(this, CHANNEL_ID)
                .setContentTitle("Calculadora de Ganhos")
                .setContentText("O widget está ativo.")
                .setSmallIcon(R.mipmap.ic_launcher)
                .build();

        if (Build.VERSION.SDK_INT >= 34) {
            startForeground(1, notification, android.content.pm.ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
        } else {
            startForeground(1, notification);
        }
    }

    private void setupLayout() {
        floatingView = LayoutInflater.from(this).inflate(R.layout.layout_floating_widget, null);

        int LAYOUT_FLAG;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            LAYOUT_FLAG = WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY;
        } else {
            LAYOUT_FLAG = WindowManager.LayoutParams.TYPE_PHONE;
        }

        params = new WindowManager.LayoutParams(
                WindowManager.LayoutParams.WRAP_CONTENT,
                WindowManager.LayoutParams.WRAP_CONTENT,
                LAYOUT_FLAG,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
                PixelFormat.TRANSLUCENT);

        params.gravity = Gravity.TOP | Gravity.START;
        params.x = 0;
        params.y = 100;

        windowManager = (WindowManager) getSystemService(WINDOW_SERVICE);
        windowManager.addView(floatingView, params);
    }

    private void setupBroadcastReceiver() {
        tripReceiver = new android.content.BroadcastReceiver() {
            @Override
            public void onReceive(android.content.Context context, Intent intent) {
                String type = intent.getStringExtra("type");
                String value = intent.getStringExtra("value");

                if (type == null || value == null)
                    return;

                try {
                    switch (type) {
                        case "price":
                            currentPrice = Double.parseDouble(value);
                            break;
                        case "km":
                            currentKm = Double.parseDouble(value);
                            break;
                        case "time":
                            currentTime = Double.parseDouble(value);
                            break;
                        case "rating":
                            currentRating = value;
                            break;
                    }
                    updateValuesOnCard();
                } catch (Exception e) {
                    e.printStackTrace();
                }
            }
        };

        android.content.IntentFilter filter = new android.content.IntentFilter("com.calculadora.ganhos.TRIP_UPDATE");
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            registerReceiver(tripReceiver, filter, android.content.Context.RECEIVER_EXPORTED);
        } else {
            registerReceiver(tripReceiver, filter);
        }
    }

    private void updateValuesOnCard() {
        if (floatingView == null)
            return;

        final View card = floatingView.findViewById(R.id.analysis_card);
        final android.widget.TextView tvValue = floatingView.findViewById(R.id.tv_trip_value);
        final android.widget.TextView tvProfitKm = floatingView.findViewById(R.id.tv_profit_km);
        final android.widget.TextView tvProfitMin = floatingView.findViewById(R.id.tv_profit_min);
        final android.widget.TextView tvRate = floatingView.findViewById(R.id.tv_passenger_rating);

        card.setVisibility(View.VISIBLE);
        tvValue.setText(String.format("R$ %.2f", currentPrice));
        tvRate.setText("★ " + currentRating);

        // Profit per KM mapping
        if (currentKm > 0) {
            double profit = currentPrice / currentKm;
            tvProfitKm.setText(String.format("R$ %.2f / km", profit));
            if (profit >= 3.0)
                tvProfitKm.setTextColor(android.graphics.Color.GREEN);
            else if (profit >= 1.5)
                tvProfitKm.setTextColor(android.graphics.Color.YELLOW);
            else
                tvProfitKm.setTextColor(android.graphics.Color.RED);
        } else {
            tvProfitKm.setText("--- / km");
        }

        // Profit per MIN mapping
        if (currentTime > 0) {
            double profitMin = currentPrice / currentTime;
            tvProfitMin.setText(String.format("R$ %.2f / min", profitMin));
            if (profitMin >= 1.0)
                tvProfitMin.setTextColor(android.graphics.Color.GREEN);
            else if (profitMin >= 0.5)
                tvProfitMin.setTextColor(android.graphics.Color.YELLOW);
            else
                tvProfitMin.setTextColor(android.graphics.Color.RED);
        } else {
            tvProfitMin.setText("--- / min");
        }
    }

    private void setupListeners() {
        final View mainBtn = floatingView.findViewById(R.id.main_btn_holder);

        mainBtn.setOnTouchListener(new View.OnTouchListener() {
            private int initialX;
            private int initialY;
            private float initialTouchX;
            private float initialTouchY;
            private long startTime;

            @Override
            public boolean onTouch(View v, MotionEvent event) {
                switch (event.getAction()) {
                    case MotionEvent.ACTION_DOWN:
                        startTime = System.currentTimeMillis();
                        initialX = params.x;
                        initialY = params.y;
                        initialTouchX = event.getRawX();
                        initialTouchY = event.getRawY();
                        return true;
                    case MotionEvent.ACTION_MOVE:
                        params.x = initialX + (int) (event.getRawX() - initialTouchX);
                        params.y = initialY + (int) (event.getRawY() - initialTouchY);
                        windowManager.updateViewLayout(floatingView, params);
                        return true;
                    case MotionEvent.ACTION_UP:
                        long duration = System.currentTimeMillis() - startTime;
                        if (duration < 200) {
                            toggleMenu();
                        }
                        return true;
                }
                return false;
            }
        });

        floatingView.findViewById(R.id.btn_camera).setOnClickListener(v -> {
            Toast.makeText(this, "OCR não implementado", Toast.LENGTH_SHORT).show();
        });

        floatingView.findViewById(R.id.btn_semaphore).setOnClickListener(v -> {
            View card = floatingView.findViewById(R.id.analysis_card);
            card.setVisibility(card.getVisibility() == View.VISIBLE ? View.GONE : View.VISIBLE);
        });

        floatingView.findViewById(R.id.btn_history).setOnClickListener(v -> openAppAction("history"));
        floatingView.findViewById(R.id.btn_video).setOnClickListener(v -> openAppAction("videos"));
        floatingView.findViewById(R.id.close_btn).setOnClickListener(v -> stopSelf());
    }

    private void toggleMenu() {
        isExpanded = !isExpanded;
        View menu = floatingView.findViewById(R.id.expanded_menu);
        menu.setVisibility(isExpanded ? View.VISIBLE : View.GONE);
    }

    private void openAppAction(String action) {
        Intent intent = new Intent(this, MainActivity.class);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        intent.putExtra("ACTION", action);
        startActivity(intent);
        if (isExpanded)
            toggleMenu();
    }

    @Override
    public void onDestroy() {
        super.onDestroy();
        if (tripReceiver != null)
            unregisterReceiver(tripReceiver);
        if (floatingView != null)
            windowManager.removeView(floatingView);
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        return START_STICKY;
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
