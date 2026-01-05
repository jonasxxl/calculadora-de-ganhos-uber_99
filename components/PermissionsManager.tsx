import React, { useEffect, useState } from 'react';
import { requestAppPermissions, checkAllPermissions, openSettings, openAccessibilitySettings, openOverlaySettings } from '../services/permissions';
import { Capacitor } from '@capacitor/core';
import { Geolocation } from '@capacitor/geolocation';

interface PermissionState {
    location: boolean;
    overlay: boolean;
    accessibility: boolean;
    allGranted: boolean;
}

export const PermissionsManager: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [permissionsGranted, setPermissionsGranted] = useState(false);
    const [showPermissionDialog, setShowPermissionDialog] = useState(false);
    const [permissionState, setPermissionState] = useState<PermissionState>({
        location: false,
        overlay: false,
        accessibility: false,
        allGranted: false,
    });

    useEffect(() => {
        // Only request permissions on native platforms
        if (Capacitor.isNativePlatform()) {
            checkAndRequestPermissions();
        } else {
            setPermissionsGranted(true);
        }
    }, []);

    const checkAndRequestPermissions = async () => {
        try {
            // Check if permissions are already granted
            const hasPermissions = await checkAllPermissions();

            if (hasPermissions) {
                setPermissionsGranted(true);
                return;
            }

            // Show dialog to user
            setShowPermissionDialog(true);
        } catch (error) {
            console.error('Error checking permissions:', error);
            setPermissionsGranted(true); // Continue anyway
        }
    };

    const handleRequestPermissions = async () => {
        try {
            // Request location permission first (most important)
            const locationResult = await Geolocation.requestPermissions();
            const locationGranted = locationResult.location === 'granted' || locationResult.coarseLocation === 'granted';

            // Request all other permissions
            const result = await requestAppPermissions();

            setPermissionState({
                location: locationGranted,
                overlay: result,
                accessibility: result,
                allGranted: locationGranted && result,
            });

            if (locationGranted && result) {
                setShowPermissionDialog(false);
                setPermissionsGranted(true);
            } else {
                // Some permissions denied, show settings option
                setShowPermissionDialog(true);
            }
        } catch (error) {
            console.error('Error requesting permissions:', error);
            setPermissionsGranted(true); // Continue anyway
        }
    };

    const handleOpenSettings = async () => {
        if (!permissionState.accessibility) {
            await openAccessibilitySettings();
        } else if (!permissionState.overlay) {
            await openOverlaySettings();
        } else {
            await openSettings();
        }
    };

    if (!Capacitor.isNativePlatform()) {
        return <>{children}</>;
    }

    if (!permissionsGranted && showPermissionDialog) {
        return (
            <div className="fixed inset-0 bg-[#0B120D] flex items-center justify-center p-6 z-50">
                <div className="max-w-md w-full bg-[#1c1c1e] rounded-3xl p-8 border border-white/10">
                    {/* Icon */}
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#c0fd3f] to-[#a0dd2f] flex items-center justify-center">
                        <span className="material-symbols-outlined text-black text-[40px]">shield_locked</span>
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl font-black text-white text-center mb-3">
                        Permissões Necessárias
                    </h2>

                    {/* Description */}
                    <p className="text-sm text-white/60 text-center mb-8 leading-relaxed">
                        Para funcionar corretamente, o app precisa das seguintes permissões:
                    </p>

                    {/* Permission List */}
                    <div className="space-y-4 mb-8">
                        <div className={`flex items-start gap-3 p-4 rounded-2xl ${permissionState.location ? 'bg-[#c0fd3f]/10 border border-[#c0fd3f]/20' : 'bg-white/5 border border-white/10'}`}>
                            <span className="material-symbols-outlined text-[#c0fd3f] text-[24px] mt-0.5">location_on</span>
                            <div className="flex-1">
                                <h3 className="text-sm font-bold text-white">Localização</h3>
                                <p className="text-xs text-white/50 mt-1">Para mostrar postos de combustível próximos</p>
                            </div>
                            {permissionState.location && (
                                <span className="material-symbols-outlined text-[#c0fd3f]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                            )}
                        </div>

                        <div className={`flex items-start gap-3 p-4 rounded-2xl ${permissionState.overlay ? 'bg-[#c0fd3f]/10 border border-[#c0fd3f]/20' : 'bg-white/5 border border-white/10'}`}>
                            <span className="material-symbols-outlined text-[#c0fd3f] text-[24px] mt-0.5">layers</span>
                            <div className="flex-1">
                                <h3 className="text-sm font-bold text-white">Sobreposição de Tela</h3>
                                <p className="text-xs text-white/50 mt-1">Para mostrar o semáforo sobre outros apps</p>
                            </div>
                            {permissionState.overlay && (
                                <span className="material-symbols-outlined text-[#c0fd3f]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                            )}
                        </div>

                        <div className={`flex items-start gap-3 p-4 rounded-2xl ${permissionState.accessibility ? 'bg-[#c0fd3f]/10 border border-[#c0fd3f]/20' : 'bg-white/5 border border-white/10'}`}>
                            <span className="material-symbols-outlined text-[#c0fd3f] text-[24px] mt-0.5">accessibility</span>
                            <div className="flex-1">
                                <h3 className="text-sm font-bold text-white">Acessibilidade</h3>
                                <p className="text-xs text-white/50 mt-1">Para ler informações das corridas do Uber e 99</p>
                            </div>
                            {permissionState.accessibility && (
                                <span className="material-symbols-outlined text-[#c0fd3f]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                            )}
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="space-y-3">
                        {!permissionState.allGranted ? (
                            <button
                                onClick={handleRequestPermissions}
                                className="w-full bg-gradient-to-r from-[#c0fd3f] to-[#a0dd2f] text-black py-4 rounded-2xl font-black text-sm uppercase tracking-wider hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-[#c0fd3f]/30"
                            >
                                Conceder Permissões
                            </button>
                        ) : (
                            <button
                                onClick={() => {
                                    setShowPermissionDialog(false);
                                    setPermissionsGranted(true);
                                }}
                                className="w-full bg-gradient-to-r from-[#c0fd3f] to-[#a0dd2f] text-black py-4 rounded-2xl font-black text-sm uppercase tracking-wider hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-[#c0fd3f]/30"
                            >
                                Continuar
                            </button>
                        )}

                        {permissionState.location && !permissionState.allGranted && (
                            <button
                                onClick={handleOpenSettings}
                                className="w-full bg-white/10 text-white py-4 rounded-2xl font-bold text-sm uppercase tracking-wider hover:bg-white/20 active:scale-95 transition-all border border-white/10"
                            >
                                Abrir Configurações
                            </button>
                        )}

                        <button
                            onClick={() => {
                                setShowPermissionDialog(false);
                                setPermissionsGranted(true);
                            }}
                            className="w-full text-white/40 py-3 rounded-xl font-bold text-xs uppercase tracking-wider hover:text-white/60 transition-colors"
                        >
                            Pular por Enquanto
                        </button>
                    </div>

                    {/* Warning */}
                    <div className="mt-6 flex items-start gap-2 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                        <span className="material-symbols-outlined text-yellow-500 text-[18px] mt-0.5">warning</span>
                        <p className="text-xs text-yellow-500/80 leading-relaxed">
                            Sem essas permissões, algumas funcionalidades do app não funcionarão.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return <>{children}</>;
};
