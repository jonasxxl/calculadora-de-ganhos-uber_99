# Guia de Identidade Visual K.A.D.U.

## 🎨 Configurações Realizadas (Código)

1. **Cores do Sistema (`colors.xml`)**:
   - `colorPrimaryDark`: **Preto (#000000)** (Barra de status)
   - `colorAccent`: **Verde Limão (#c0fd3f)** (Destaques)
   - `ic_launcher_background`: **Preto (#000000)** (Fundo do ícone)

2. **Ícones Adaptativos (`ic_launcher.xml`)**:
   - Configurado para usar `ic_launcher_background` (Preto) como fundo.
   - Configurado para usar `ic_launcher_foreground` (Sua Logo) como frente.

3. **Notificações (`AndroidManifest.xml`)**:
   - Configurado para buscar o ícone `ic_notification`.
   - Cor padrão definida para Verde Limão.

## 🖼️ O Que Falta (Imagens Finas)

Para que tudo fique perfeito como no WhatsApp ou 99Pay, você precisa substituir as imagens provisórias pelas versões finais geradas pelo Android Studio.

### Passo 1: Ícone de Notificação (Silhueta Branca)

O Android exige que o ícone da barra de status seja **apenas branco e transparente**. Se usar colorido, ele vira um quadrado branco.

1. **Crie uma imagem** da sua logo onde tudo que é verde/colorido seja **branco puro (#FFFFFF)** e o fundo **transparente**.
2. **Nomeie o arquivo** como `ic_notification.png`.
3. **Copie** para as pastas:
   - `android/app/src/main/res/drawable-mdpi/` (24x24 px)
   - `android/app/src/main/res/drawable-hdpi/` (36x36 px)
   - `android/app/src/main/res/drawable-xhdpi/` (48x48 px)
   - `android/app/src/main/res/drawable-xxhdpi/` (72x72 px)

### Passo 2: Ícone do App (Launcher Icon)

Para garantir que o ícone não fique cortado ou com bordas estranhas em diferentes celulares:

1. Abra o projeto `android` no **Android Studio**.
2. Clique com o botão direito na pasta `res`.
3. Vá em **New** > **Image Asset**.
4. Em **Icon Type**, selecione `Launcher Icons (Adaptive and Legacy)`.
5. Na aba **Foreground Layer**:
   - Selecione `Image`.
   - Escolha o arquivo da sua logo (`kadu-logo.png`).
   - Ajuste o **Resize** para que a logo fique dentro da "Safe Zone" (círculo preto).
6. Na aba **Background Layer**:
   - Selecione `Color`.
   - Escolha a cor preta (`#000000`).
7. Clique em **Next** e **Finish**.

Isso irá gerar automaticamente todas as versões do ícone (redondo, quadrado, gota) para todos os modelos de celular.

## 🚀 Resumo para seu Designer/Desenvolvedor

> "O código já está configurado para usar `ic_launcher_foreground` para o ícone do app e `ic_notification` para notificações. Por favor, gere os assets finais usando o Image Asset Studio do Android Studio para garantir a densidade correta de pixels (mdpi até xxxhdpi) e substitua os arquivos na pasta `res/mipmap` e `res/drawable`."

---

**Nota**: Até que isso seja feito, o app usará o arquivo `kadu-logo.png` que copiei temporariamente para a pasta drawable, o que funciona, mas pode não ter a qualidade perfeita de um ícone nativo gerado.
