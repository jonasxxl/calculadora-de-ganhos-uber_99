# Guia de Instalação: Plugin NativeSettings

## 🎯 Objetivo
Este plugin permite que os botões de permissão do K.A.D.U. abram diretamente as telas de configuração do Android, assim como fazem apps profissionais como Gigu e Zeca.

## 📱 Arquivos Criados

### 1. Plugin Java (`NativeSettingsPlugin.java`)
Localização: `android/app/src/main/java/com/calculadora/ganhos/NativeSettingsPlugin.java`

Este arquivo contém os **Intents do Android** para abrir cada tela de configuração específica.

### 2. Interface TypeScript (`nativeSettings.ts`)
Localização: `services/nativeSettings.ts`

Interface TypeScript para usar o plugin no código React.

### 3. Implementação Web (`web.ts`)
Localização: `services/web.ts`

Fallback para quando o app roda no navegador (modo desenvolvimento).

## 🔧 Passo a Passo de Instalação

### Passo 1: Registrar o Plugin no MainActivity

Edite o arquivo: `android/app/src/main/java/com/calculadora/ganhos/MainActivity.java`

Adicione o import:
```java
import com.calculadora.ganhos.NativeSettingsPlugin;
```

E registre o plugin no método `onCreate`:
```java
public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        
        // Registra o plugin personalizado
        registerPlugin(NativeSettingsPlugin.class);
    }
}
```

### Passo 2: Sincronizar o Capacitor

Execute no terminal:
```bash
npx cap sync android
```

### Passo 3: Rebuild do App

```bash
cd android
./gradlew clean
./gradlew build
```

## ✅ Como Funciona

### Mapeamento de Permissões → Intents

| Permissão | Intent Usado | Tela que Abre |
|-----------|--------------|---------------|
| **Acessibilidade** | `Settings.ACTION_ACCESSIBILITY_SETTINGS` | Configurações de Acessibilidade |
| **Sobreposição** | `Settings.ACTION_MANAGE_OVERLAY_PERMISSION` | Exibir sobre outros apps |
| **Localização** | `Settings.ACTION_LOCATION_SOURCE_SETTINGS` | Configurações de Localização |
| **Bateria** | `Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` | Otimização de Bateria |
| **Notificações** | `Settings.ACTION_APP_NOTIFICATION_SETTINGS` | Notificações do App |
| **Câmera/Microfone** | `Settings.ACTION_APPLICATION_DETAILS_SETTINGS` | Configurações Gerais do App |

### Fluxo de Uso

1. **Usuário clica** no toggle de uma permissão
2. **App abre** a tela de configuração específica do Android
3. **Usuário ativa** a permissão
4. **Usuário volta** para o app (botão voltar do Android)
5. **App verifica** automaticamente se a permissão foi ativada
6. **Toggle muda** para verde limão (#c0fd3f) automaticamente

## 🎨 Indicação Visual

Quando uma permissão está **ativa**, o toggle fica **verde limão** (#c0fd3f), igual ao design do K.A.D.U.

## 🧪 Como Testar

1. Compile e instale o app no dispositivo Android
2. Vá para a tela de Permissões
3. Clique em qualquer permissão desativada
4. **Deve abrir** a tela de configuração específica do Android
5. Ative a permissão
6. Volte para o app
7. **O toggle deve ficar verde** automaticamente

## 🚨 Solução de Problemas

### Plugin não registrado
**Erro**: `Plugin NativeSettings does not have web implementation`

**Solução**: Certifique-se de que o plugin está registrado no `MainActivity.java`

### Tela de configuração não abre
**Erro**: Intent não funciona

**Solução**: 
- Verifique se o `npx cap sync` foi executado
- Rebuild o projeto Android
- Verifique os logs do Logcat

### Permissão não atualiza automaticamente
**Problema**: Toggle não fica verde após ativar

**Solução**: 
- Verifique se o método `checkCurrentPermissions()` está sendo chamado
- Adicione um listener para `onResume()` no MainActivity

## 📚 Métodos Disponíveis

```typescript
import NativeSettings from '../services/nativeSettings';

// Abre configuração de Acessibilidade
await NativeSettings.openAccessibilitySettings();

// Abre configuração de Sobreposição
await NativeSettings.openOverlaySettings();

// Abre configuração de Localização
await NativeSettings.openLocationSettings();

// Abre configuração de Bateria
await NativeSettings.openBatteryOptimizationSettings();

// Abre configuração de Notificações
await NativeSettings.openNotificationSettings();

// Abre configurações gerais do app
await NativeSettings.openAppSettings();

// Verifica se sobreposição está ativa
const { granted } = await NativeSettings.checkOverlayPermission();

// Verifica se bateria está otimizada
const { granted } = await NativeSettings.checkBatteryOptimization();
```

## 🎯 Benefícios

✅ **Profissional**: Funciona como apps grandes (Gigu, Zeca)  
✅ **Intuitivo**: Usuário vai direto para a configuração certa  
✅ **Automático**: Toggle atualiza sozinho quando usuário volta  
✅ **Visual**: Cor verde limão indica permissão ativa  

---

**Nota**: Este plugin é essencial para a experiência profissional do K.A.D.U., garantindo que o motorista consiga configurar todas as permissões facilmente.
