import { WebPlugin } from '@capacitor/core';
import type { NativeSettingsPlugin } from './nativeSettings';

export class NativeSettingsWeb extends WebPlugin implements NativeSettingsPlugin {
    async openOverlaySettings(): Promise<{ success: boolean }> {
        console.log('openOverlaySettings não disponível na web');
        return { success: false };
    }

    async openAccessibilitySettings(): Promise<{ success: boolean }> {
        console.log('openAccessibilitySettings não disponível na web');
        return { success: false };
    }

    async openLocationSettings(): Promise<{ success: boolean }> {
        console.log('openLocationSettings não disponível na web');
        return { success: false };
    }

    async openBatteryOptimizationSettings(): Promise<{ success: boolean }> {
        console.log('openBatteryOptimizationSettings não disponível na web');
        return { success: false };
    }

    async openNotificationSettings(): Promise<{ success: boolean }> {
        console.log('openNotificationSettings não disponível na web');
        return { success: false };
    }

    async openAppSettings(): Promise<{ success: boolean }> {
        console.log('openAppSettings não disponível na web');
        return { success: false };
    }

    async checkOverlayPermission(): Promise<{ granted: boolean }> {
        console.log('checkOverlayPermission não disponível na web');
        return { granted: false };
    }

    async checkBatteryOptimization(): Promise<{ granted: boolean }> {
        console.log('checkBatteryOptimization não disponível na web');
        return { granted: false };
    }

    async checkAccessibilityPermission(): Promise<{ granted: boolean }> {
        console.log('checkAccessibilityPermission não disponível na web');
        return { granted: false };
    }

    async checkNotificationPermission(): Promise<{ granted: boolean }> {
        console.log('checkNotificationPermission não disponível na web');
        return { granted: false };
    }
}
