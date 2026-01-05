import { Preferences } from '@capacitor/preferences';
import { Capacitor } from '@capacitor/core';

/**
 * Storage service that works on both web and native platforms
 * Uses Capacitor Preferences for native and localStorage for web
 */

export const storage = {
    async setItem(key: string, value: any): Promise<void> {
        try {
            const stringValue = JSON.stringify(value);

            if (Capacitor.isNativePlatform()) {
                await Preferences.set({ key, value: stringValue });
            } else {
                localStorage.setItem(key, stringValue);
            }
        } catch (error) {
            console.error(`Error saving ${key}:`, error);
        }
    },

    async getItem<T>(key: string, defaultValue?: T): Promise<T | null> {
        try {
            let stringValue: string | null = null;

            if (Capacitor.isNativePlatform()) {
                const result = await Preferences.get({ key });
                stringValue = result.value;
            } else {
                stringValue = localStorage.getItem(key);
            }

            if (!stringValue || stringValue === 'undefined' || stringValue === 'null') {
                return defaultValue ?? null;
            }

            return JSON.parse(stringValue) as T;
        } catch (error) {
            console.error(`Error loading ${key}:`, error);
            return defaultValue ?? null;
        }
    },

    async removeItem(key: string): Promise<void> {
        try {
            if (Capacitor.isNativePlatform()) {
                await Preferences.remove({ key });
            } else {
                localStorage.removeItem(key);
            }
        } catch (error) {
            console.error(`Error removing ${key}:`, error);
        }
    },

    async clear(): Promise<void> {
        try {
            if (Capacitor.isNativePlatform()) {
                await Preferences.clear();
            } else {
                localStorage.clear();
            }
        } catch (error) {
            console.error('Error clearing storage:', error);
        }
    },

    async keys(): Promise<string[]> {
        try {
            if (Capacitor.isNativePlatform()) {
                const result = await Preferences.keys();
                return result.keys;
            } else {
                return Object.keys(localStorage);
            }
        } catch (error) {
            console.error('Error getting keys:', error);
            return [];
        }
    }
};

// Helper functions for common data
export const saveUserData = async (data: {
    userName?: string;
    userEmail?: string;
    userPhoto?: string;
    carModel?: string;
    uid?: string;
}) => {
    const promises = [];

    if (data.userName) promises.push(storage.setItem('userName', data.userName));
    if (data.userEmail) promises.push(storage.setItem('userEmail', data.userEmail));
    if (data.userPhoto) promises.push(storage.setItem('userPhoto', data.userPhoto));
    if (data.carModel) promises.push(storage.setItem('carModel', data.carModel));
    if (data.uid) promises.push(storage.setItem('uid', data.uid));

    await Promise.all(promises);
};

export const loadUserData = async () => {
    const [userName, userEmail, userPhoto, carModel, uid] = await Promise.all([
        storage.getItem<string>('userName', 'Jenifer'),
        storage.getItem<string>('userEmail', 'jenifer@exemplo.com'),
        storage.getItem<string>('userPhoto', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1780&auto=format&fit=crop'),
        storage.getItem<string>('carModel', 'Honda Civic'),
        storage.getItem<string>('uid', ''),
    ]);

    return { userName, userEmail, userPhoto, carModel, uid };
};

export const clearUserData = async () => {
    await Promise.all([
        storage.removeItem('userName'),
        storage.removeItem('userEmail'),
        storage.removeItem('userPhoto'),
        storage.removeItem('carModel'),
        storage.removeItem('uid'),
    ]);
};
