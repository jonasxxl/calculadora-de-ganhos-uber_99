# Guia de Instalação e Solução de Problemas (Android)

Se você está tendo problemas para instalar o app no seu dispositivo (como Poco X3/X5/Pro com HyperOS ou MIUI), leia atentamente abaixo.

## 1. Por que o aviso de "App Malicioso" ou "Vírus"?
O Android exibe esse aviso por dois motivos principais:

1.  **Fonte Desconhecida:** O app não foi baixado na Play Store.
2.  **Permissões Sensíveis:** O app solicita acesso ao **Serviço de Acessibilidade** (`MyAccessibilityService`).
    *   **O que isso faz?** Essa permissão é necessária para que a calculadora "leia" a tela do Uber/99 e pegue os valores da corrida. Sem isso, o app não funciona.
    *   **Por que o alerta?** Apps maliciosos usam essa permissão para roubar dados. Como seu app é legítimo mas não foi verificado pelo Google, o sistema bloqueia por precaução.

**Solução:**
*   Durante a instalação, clique em **"Mais detalhes"** > **"Instalar assim mesmo" (Install anyway)**.
*   Se o Google Play Protect bloquear, você pode desativá-lo temporariamente ou clicar em "Ignorar".

## 2. Tamanho do APK (8 MB)
Isso está **correto e normal**.
*   O app usa tecnologia híbrida (Capacitor). O código real é muito leve.
*   Não se preocupe com o tamanho pequeno; isso significa que o app está otimizado.

## 3. "Não funcionou nada" - O que fazer?
Se o app fechou sozinho ou não abriu:

### Passo A: Habilitar "Configurações Restritas" (Android 13+)
Em sistemas recentes (como HyperOS e Android 13/14), você não consegue ativar a acessibilidade de apps instalados por fora (APK) imediatamente.

1.  Vá em **Configurações** do celular > **Apps** > **Gerenciar Apps**.
2.  Ache o **Calculadora de Ganhos**.
3.  (Importante) Clique nos três pontinhos no canto superior direito (se houver) ou role até o fim e procure por **"Permitir configurações restritas"**.
4.  Confirme a permissão.

### Passo B: Ativar a Acessibilidade Manulamente
O app não ativa sozinho. Você precisa ir em:
1.  **Configurações** > **Configurações Adicionais** > **Acessibilidade**.
2.  Em **Apps baixados** (ou Serviços instalados), clique em **Calculadora de Ganhos**.
3.  Ative a chave.

### Passo C: Sobreposição de Tela
1.  O app também precisa desenhar sobre outros apps.
2.  Vá nas permissões do app e garanta que **"Mostrar sobre outros apps"** (Overlay) está ativado.

## Resumo
O comportamento que você viu é uma defesa padrão do Android. Para testar em seu dispositivo pessoal (`debug`), você precisa transpor essas barreiras de segurança manualmente.
