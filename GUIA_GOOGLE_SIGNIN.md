# Guia de Configuração: Google Sign-In com Seleção de Conta

## 🎯 Problema Identificado
O login com Google está configurado para "Silent Sign-In" (login silencioso), fazendo com que o app entre automaticamente sem mostrar a janela de seleção de e-mail.

## ✅ Solução Implementada

### 1. Configuração do Firebase (`services/firebase.ts`)

Foram adicionadas as seguintes configurações ao `GoogleAuthProvider`:

```typescript
// Força a janela de seleção de conta a aparecer sempre
googleProvider.setCustomParameters({
    prompt: 'select_account'
});

// Solicita permissões básicas
googleProvider.addScope('profile');
googleProvider.addScope('email');

// Solicita permissão para backup no Google Drive
googleProvider.addScope('https://www.googleapis.com/auth/drive.appdata');
```

### 2. O que cada configuração faz:

#### `prompt: 'select_account'`
- **Obriga** o Google a mostrar a janela de seleção de e-mail **sempre**
- O usuário escolhe qual conta quer usar
- Profissional e transparente

#### Escopos (`addScope`)
- `profile`: Acesso ao nome e foto do usuário
- `email`: Acesso ao e-mail do usuário
- `drive.appdata`: Permissão para salvar backup no Google Drive do usuário

## 📱 Configuração Necessária no Android (Capacitor)

### Passo 1: Instalar o Plugin do Google Auth
```bash
npm install @codetrix-studio/capacitor-google-auth
npx cap sync
```

### Passo 2: Configurar o `capacitor.config.ts`
Adicione a configuração do Google Sign-In:

```typescript
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kadu.app',
  appName: 'Kadu',
  webDir: 'dist',
  plugins: {
    GoogleAuth: {
      scopes: ['profile', 'email', 'https://www.googleapis.com/auth/drive.appdata'],
      serverClientId: 'SEU_WEB_CLIENT_ID.apps.googleusercontent.com',
      forceCodeForRefreshToken: true,
    },
  },
};

export default config;
```

### Passo 3: Configurar o Android (`android/app/build.gradle`)
Adicione a dependência do Google Sign-In:

```gradle
dependencies {
    // ... outras dependências
    implementation 'com.google.android.gms:play-services-auth:20.7.0'
}
```

### Passo 4: Atualizar o `authService.ts` para usar o plugin nativo

```typescript
import { GoogleAuth } from '@codetrix-studio/capacitor-google-auth';
import { Capacitor } from '@capacitor/core';

export const authService = {
    // ... outros métodos
    
    loginWithGoogle: async () => {
        try {
            if (Capacitor.isNativePlatform()) {
                // Login nativo no Android/iOS
                const googleUser = await GoogleAuth.signIn();
                
                // Aqui você pode usar o token para autenticar no Firebase
                // ou usar diretamente os dados do usuário
                return {
                    email: googleUser.email,
                    name: googleUser.name,
                    photo: googleUser.imageUrl,
                    id: googleUser.id
                };
            } else {
                // Login web (navegador)
                const result = await signInWithPopup(auth, googleProvider);
                return result.user;
            }
        } catch (error: any) {
            console.error('Erro no login Google:', error);
            throw error;
        }
    },
};
```

## 🔑 Configuração no Firebase Console

### 1. Obter o SHA-1 do App

#### Para Debug:
```bash
cd android
./gradlew signingReport
```

#### Para Release:
```bash
keytool -list -v -keystore seu-keystore.jks -alias seu-alias
```

### 2. Adicionar SHA-1 no Firebase
1. Acesse o [Firebase Console](https://console.firebase.google.com)
2. Selecione seu projeto
3. Vá em **Configurações do Projeto** (ícone de engrenagem)
4. Role até **Seus apps**
5. Clique no app Android
6. Adicione os **SHA-1** (debug e release)
7. Clique em **Salvar**

### 3. Baixar o novo `google-services.json`
Após adicionar os SHA-1, baixe o arquivo atualizado e substitua em:
```
android/app/google-services.json
```

## 🔐 Configuração no Google Cloud Console

1. Acesse o [Google Cloud Console](https://console.cloud.google.com)
2. Selecione seu projeto
3. Vá em **APIs e Serviços** > **Credenciais**
4. Clique em **Criar Credenciais** > **ID do cliente OAuth 2.0**
5. Tipo: **Aplicativo Android**
6. Nome do pacote: `com.kadu.app` (ou seu package name)
7. Adicione o **SHA-1** de debug e release
8. Clique em **Criar**

## ✅ Checklist de Verificação

- [ ] `firebase.ts` configurado com `prompt: 'select_account'`
- [ ] Escopos do Drive adicionados
- [ ] Plugin `@codetrix-studio/capacitor-google-auth` instalado
- [ ] `capacitor.config.ts` configurado
- [ ] SHA-1 de debug adicionado no Firebase
- [ ] SHA-1 de release adicionado no Firebase (para produção)
- [ ] `google-services.json` atualizado
- [ ] Credenciais OAuth criadas no Google Cloud Console
- [ ] `authService.ts` atualizado para usar plugin nativo

## 🧪 Como Testar

1. **Desinstale** o app completamente do dispositivo
2. **Reinstale** o app
3. Clique em "Entrar com Google"
4. **Deve aparecer** a janela de seleção de conta
5. **Deve solicitar** permissão para acessar o Drive (na primeira vez)

## 🚨 Problemas Comuns

### A janela não aparece
- Verifique se o SHA-1 está correto no Firebase
- Confirme que o `google-services.json` está atualizado
- Limpe o cache: `npx cap sync` e reinstale o app

### Erro "API not enabled"
- Ative a **Google Sign-In API** no Google Cloud Console
- Ative a **Google Drive API** no Google Cloud Console

### Erro de autenticação
- Verifique se o `serverClientId` no `capacitor.config.ts` está correto
- Deve ser o **Web Client ID** do Firebase Console

## 📚 Documentação de Referência

- [Capacitor Google Auth Plugin](https://github.com/CodetrixStudio/CapacitorGoogleAuth)
- [Firebase Authentication](https://firebase.google.com/docs/auth/web/google-signin)
- [Google Drive API Scopes](https://developers.google.com/drive/api/guides/api-specific-auth)

---

**Nota**: Este guia garante que o K.A.D.U. terá um login profissional com Google, mostrando sempre a janela de seleção de conta e solicitando as permissões necessárias para o backup no Drive.
