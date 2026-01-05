import { registerPlugin } from '@capacitor/core';

export interface PermissionsPlugin {
    requestAllPermissions(): Promise<{ granted: boolean }>;
    requestLocationPermission(): Promise<{ granted: boolean }>;
    requestOverlayPermission(): Promise<{ granted: boolean }>;
    requestAccessibilityPermission(): Promise<{ granted: boolean }>;
    checkPermissions(): Promise<{
        location: boolean;
        overlay: boolean;
        accessibility: boolean;
        notifications: boolean;
    }>;
    openAppSettings(): Promise<void>;
    openAccessibilitySettings(): Promise<void>;
    openOverlaySettings(): Promise<void>;
    openBatterySettings(): Promise<void>;
    startFloatingService(): Promise<void>;
    stopFloatingService(): Promise<void>;
}

const Permissions = registerPlugin<PermissionsPlugin>('Permissions', {
    web: () => ({
        async requestAllPermissions() {
            console.log('Web: Permissions not needed');
            return { granted: true };
        },
        async requestLocationPermission() {
            try {
                const result = await navigator.geolocation.getCurrentPosition(() => { });
                return { granted: true };
            } catch {
                return { granted: false };
            }
        },
        async requestOverlayPermission() {
            return { granted: true };
        },
        async requestAccessibilityPermission() {
            return { granted: true };
        },
        async checkPermissions() {
            return {
                location: true,
                overlay: true,
                accessibility: true,
                notifications: true,
            };
        },
        async openAppSettings() {
            console.log('Web: Cannot open app settings');
        },
        async openAccessibilitySettings() {
            console.log('Web: Cannot open accessibility settings');
        },
        async openOverlaySettings() {
            console.log('Web: Cannot open overlay settings');
        },
        async openBatterySettings() {
            console.log('Web: Cannot open battery settings');
        },
        async startFloatingService() {
            console.log('Web: Starting fake floating service');
        },
        async stopFloatingService() {
            console.log('Web: Stopping fake floating service');
        },
    }),
});

export default Permissions;

// Helper function to request all permissions at app startup
export const requestAppPermissions = async (): Promise<boolean> => {
    try {
        const result = await Permissions.requestAllPermissions();
        return result.granted;
    } catch (error) {
        console.error('Error requesting permissions:', error);
        return false;
    }
};

// Check if all required permissions are granted
export const checkAllPermissions = async (): Promise<boolean> => {
    try {
        const result = await Permissions.checkPermissions();
        return result.location && result.overlay && result.accessibility && result.notifications;
    } catch (error) {
        console.error('Error checking permissions:', error);
        return false;
    }
};

// Open device settings for manual permission grant
export const openSettings = async (): Promise<void> => {
    try {
        await Permissions.openAppSettings();
    } catch (error) {
        console.error('Error opening settings:', error);
    }
};

export const openAccessibilitySettings = async (): Promise<void> => {
    try {
        await Permissions.openAccessibilitySettings();
    } catch (error) {
        console.error('Error opening accessibility settings:', error);
    }
};

export const openOverlaySettings = async (): Promise<void> => {
    try {
        await Permissions.openOverlaySettings();
    } catch (error) {
        console.error('Error opening overlay settings:', error);
    }
};

export const openBatterySettings = async (): Promise<void> => {
    try {
        await Permissions.openBatterySettings();
    } catch (error) {
        console.error('Error opening battery settings:', error);
    }
};
