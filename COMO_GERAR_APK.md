# Guia: Como Gerar o APK do Projeto

Este projeto foi configurado com **Capacitor** para permitir a criação de um aplicativo Android nativo a partir do código Web.

## Pré-requisitos
Para gerar o APK, você precisa ter instalado no seu computador:
1.  **JDK (Java Development Kit)**: Versão 17 ou superior.
2.  **Android Studio**: Inclui o Android SDK e ferramentas de build.

## Passos para Gerar o APK

### 1. Preparar o Projeto
Abra o terminal na pasta do projeto e execute:

```powershell
# Instala as dependências (já feito)
npm install

# Compila o projeto Web
npm run build

# Sincroniza com a pasta Android
npx cap sync
```

### 2. Abrir no Android Studio
Execute o comando abaixo para abrir o projeto nativo:

```powershell
npx cap open android
```

### 3. Gerar o APK (Pelo Android Studio)
1.  Espere o Android Studio indexar o projeto.
2.  Vá no menu **Build** > **Build Bundle(s) / APK(s)** > **Build APK(s)**.
3.  Quando terminar, uma notificação aparecerá com o link "locate". Clique para abrir a pasta com o arquivo `.apk`.

### 4. Alternativa: Linha de Comando
Se você já tiver o Java e Android SDK configurados no PATH, pode tentar:

```powershell
cd android
.\gradlew.bat assembleDebug
```
O APK será gerado em: `android/app/build/outputs/apk/debug/app-debug.apk`

---

## Solução de Problemas

**Erro: JAVA_HOME is not set**
Isso significa que o Java não foi encontrado. Instale o JDK ou o Android Studio e verifique suas variáveis de ambiente.
