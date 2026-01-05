import { registerPlugin } from '@capacitor/core';
import { NativeSettingsWeb } from './web';

export interface NativeSettingsPlugin {
    /**
     * Abre a tela de configuração de Sobreposição (Display over other apps)
     * Necessário para o "semáforo" aparecer sobre a Uber/99
     */
    openOverlaySettings(): Promise<{ success: boolean }>;

    /**
     * Abre a tela de configuração de Acessibilidade
     * Essencial para ler os dados das corridas da Uber e 99
     */
    openAccessibilitySettings(): Promise<{ success: boolean }>;

    /**
     * Abre a tela de configuração de Localização
     * Para mostrar os postos de combustível ao redor
     */
    openLocationSettings(): Promise<{ success: boolean }>;

    /**
     * Abre a tela de Otimização de Bateria
     * Para que o Android não "mate" o app enquanto o motorista dirige
     */
    openBatteryOptimizationSettings(): Promise<{ success: boolean }>;

    /**
     * Abre a tela de configuração de Notificações
     * Para enviar alertas de ganhos e melhores postos
     */
    openNotificationSettings(): Promise<{ success: boolean }>;

    /**
     * Abre a tela geral de configurações do app
     */
    openAppSettings(): Promise<{ success: boolean }>;

    /**
     * Verifica se a permissão de sobreposição está ativa
     */
    checkOverlayPermission(): Promise<{ granted: boolean }>;

    /**
     * Verifica se a otimização de bateria está desativada
     */
    checkBatteryOptimization(): Promise<{ granted: boolean }>;

    /**
     * Verifica se o serviço de acessibilidade está ativo
     */
    checkAccessibilityPermission(): Promise<{ granted: boolean }>;

    /**
     * Verifica se a permissão de notificações está ativa
     */
    checkNotificationPermission(): Promise<{ granted: boolean }>;
}

const NativeSettings = registerPlugin<NativeSettingsPlugin>('NativeSettings', {
    web: () => new NativeSettingsWeb(),
});

export default NativeSettings;
