package com.calculadora.ganhos;

import android.content.Intent;
import android.net.Uri;
import android.provider.Settings;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "NativeSettings")
public class NativeSettingsPlugin extends Plugin {

    /**
     * Abre a tela de configuração de Sobreposição (Display over other apps)
     * Necessário para o "semáforo" aparecer sobre a Uber/99
     */
    @PluginMethod
    public void openOverlaySettings(PluginCall call) {
        try {
            Intent intent = new Intent(
                    Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                    Uri.parse("package:" + getContext().getPackageName()));
            getActivity().startActivity(intent);

            JSObject ret = new JSObject();
            ret.put("success", true);
            call.resolve(ret);
        } catch (Exception e) {
            call.reject("Erro ao abrir configurações de sobreposição", e);
        }
    }

    /**
     * Abre a tela de configuração de Acessibilidade
     * Essencial para ler os dados das corridas da Uber e 99
     */
    @PluginMethod
    public void openAccessibilitySettings(PluginCall call) {
        try {
            Intent intent = new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS);
            getActivity().startActivity(intent);

            JSObject ret = new JSObject();
            ret.put("success", true);
            call.resolve(ret);
        } catch (Exception e) {
            call.reject("Erro ao abrir configurações de acessibilidade", e);
        }
    }

    /**
     * Abre a tela de configuração de Localização
     * Para mostrar os postos de combustível ao redor
     */
    @PluginMethod
    public void openLocationSettings(PluginCall call) {
        try {
            Intent intent = new Intent(Settings.ACTION_LOCATION_SOURCE_SETTINGS);
            getActivity().startActivity(intent);

            JSObject ret = new JSObject();
            ret.put("success", true);
            call.resolve(ret);
        } catch (Exception e) {
            call.reject("Erro ao abrir configurações de localização", e);
        }
    }

    /**
     * Abre a tela de Otimização de Bateria
     * Para que o Android não "mate" o app enquanto o motorista dirige
     */
    @PluginMethod
    public void openBatteryOptimizationSettings(PluginCall call) {
        try {
            Intent intent = new Intent(
                    Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS,
                    Uri.parse("package:" + getContext().getPackageName()));
            getActivity().startActivity(intent);

            JSObject ret = new JSObject();
            ret.put("success", true);
            call.resolve(ret);
        } catch (Exception e) {
            call.reject("Erro ao abrir configurações de bateria", e);
        }
    }

    /**
     * Abre a tela de configuração de Notificações
     * Para enviar alertas de ganhos e melhores postos
     */
    @PluginMethod
    public void openNotificationSettings(PluginCall call) {
        try {
            Intent intent = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                    .putExtra(Settings.EXTRA_APP_PACKAGE, getContext().getPackageName());
            getActivity().startActivity(intent);

            JSObject ret = new JSObject();
            ret.put("success", true);
            call.resolve(ret);
        } catch (Exception e) {
            call.reject("Erro ao abrir configurações de notificações", e);
        }
    }

    /**
     * Abre a tela geral de configurações do app
     */
    @PluginMethod
    public void openAppSettings(PluginCall call) {
        try {
            Intent intent = new Intent(
                    Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                    Uri.parse("package:" + getContext().getPackageName()));
            getActivity().startActivity(intent);

            JSObject ret = new JSObject();
            ret.put("success", true);
            call.resolve(ret);
        } catch (Exception e) {
            call.reject("Erro ao abrir configurações do app", e);
        }
    }

    /**
     * Verifica se a permissão de sobreposição está ativa
     */
    @PluginMethod
    public void checkOverlayPermission(PluginCall call) {
        boolean hasPermission = Settings.canDrawOverlays(getContext());

        JSObject ret = new JSObject();
        ret.put("granted", hasPermission);
        call.resolve(ret);
    }

    /**
     * Verifica se a otimização de bateria está desativada
     */
    @PluginMethod
    public void checkBatteryOptimization(PluginCall call) {
        android.os.PowerManager pm = (android.os.PowerManager) getContext()
                .getSystemService(android.content.Context.POWER_SERVICE);
        boolean isIgnoring = pm.isIgnoringBatteryOptimizations(getContext().getPackageName());

        JSObject ret = new JSObject();
        ret.put("granted", isIgnoring);
        call.resolve(ret);
    }

    /**
     * Verifica se o serviço de acessibilidade está ativo
     */
    @PluginMethod
    public void checkAccessibilityPermission(PluginCall call) {
        int accessibilityEnabled = 0;
        final String service = getContext().getPackageName() + "/" + MyAccessibilityService.class.getCanonicalName();
        boolean accessEnabled = false;

        try {
            accessibilityEnabled = Settings.Secure.getInt(
                    getContext().getApplicationContext().getContentResolver(),
                    android.provider.Settings.Secure.ACCESSIBILITY_ENABLED);
        } catch (Settings.SettingNotFoundException e) {
            // Ignorar
        }

        android.text.TextUtils.SimpleStringSplitter mStringColonSplitter = new android.text.TextUtils.SimpleStringSplitter(
                ':');

        if (accessibilityEnabled == 1) {
            String settingValue = Settings.Secure.getString(
                    getContext().getApplicationContext().getContentResolver(),
                    Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES);
            if (settingValue != null) {
                mStringColonSplitter.setString(settingValue);
                while (mStringColonSplitter.hasNext()) {
                    String accessibilityService = mStringColonSplitter.next();
                    if (accessibilityService.equalsIgnoreCase(service)) {
                        accessEnabled = true;
                        break;
                    }
                }
            }
        }

        JSObject ret = new JSObject();
        ret.put("granted", accessEnabled);
        call.resolve(ret);
    }

    /**
     * Verifica se a permissão de notificações está ativa
     */
    @PluginMethod
    public void checkNotificationPermission(PluginCall call) {
        boolean granted = androidx.core.app.NotificationManagerCompat.from(getContext()).areNotificationsEnabled();

        JSObject ret = new JSObject();
        ret.put("granted", granted);
        call.resolve(ret);
    }
}
