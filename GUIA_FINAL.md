# Guia Final de Build e Instalação

O código do projeto foi corrigido para resolver os problemas de permissão e visualização do mapa. Como o ambiente de terminal apresentou instabilidade para gerar o APK diretamente, siga estes passos no **Android Studio** para garantir um build limpo e funcional.

## 1. Atualizar e Sincronizar (Já realizado)
O código Web (React) foi compilado e sincronizado com o projeto Android (`npx cap sync android`). Todos os arquivos nativos (`.java`, `config`, `xml`) já estão editados com as correções.

## 2. Passos no Android Studio
1.  **Parar a execução atual:** Clique no botão "Stop" (quadrado vermelho) se o app estiver rodando.
2.  **Sincronizar Gradle:** Clique no ícone de "Elefante" (Sync Project with Gradle Files) ou vá em **File > Sync Project with Gradle Files**. Aguarde terminar.
3.  **Limpar e Reconstruir (Essencial):**
    *   Vá no menu **Build > Clean Project**.
    *   Depois vá em **Build > Rebuild Project**.
    *   *Isso garante que as alterações no código Java (permissões) sejam compiladas do zero.*

## 3. Rodar no Dispositivo
1.  Conecte seu Poco/Xiaomi via USB.
2.  Clique em **Run** (Play verde).
3.  **Atenção na Instalação:**
    *   Se aparecer "Instalação Bloqueada" ou "App Malicioso", clique em **Mais Detalhes > Instalar Assim Mesmo**.
    *   Isso acontece porque o app usa **Acessibilidade** e não está na Play Store.

## 4. Configurar Permissões (Dentro do App)
Ao abrir o app pela primeira vez:
1.  Clique no botão para conceder permissões.
2.  **Acessibilidade:** Você será levado para a tela de configurações. Procure por "Calculadora de Ganhos" (pode estar em "Serviços Instalados" ou "Apps Baixados") e **ATIVE**.
    *   *Dica para HyperOS/Xiaomi:* Se não conseguir ativar, vá em **Configurações do Celular > Apps > Calculadora > Permitir Configurações Restritas** primeiro.
3.  **Sobreposição:** Ative a chave "Permitir sobreposição a outros apps".
4.  **Localização:** Escolha "Permitir durante o uso do app".

## 5. Testar Mapa e Postos
*   Vá para a tela de Postos.
*   Certifique-se de que o GPS está ligado.
*   Aguarde alguns segundos. O mapa deve centralizar na sua posição (bola azul) e carregar os ícones dos postos.

**Resumo das Correções Aplicadas:**
*   **Permissões:** O loop infinito da tela de permissões foi corrigido (o app agora lê corretamente se a acessibilidade está ativa).
*   **Mapa:** Habilitaddo tráfego de rede para carregar os postos corretamente.
