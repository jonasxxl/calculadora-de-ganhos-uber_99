# 🔐 Guia de Permissões do Android

## ✅ Permissões Configuradas no App

O aplicativo agora solicita **automaticamente** as seguintes permissões ao iniciar:

### 1. **📍 Localização (Location)**
- **FINE_LOCATION** - Localização precisa
- **COARSE_LOCATION** - Localização aproximada  
- **BACKGROUND_LOCATION** - Localização em segundo plano

**Para que serve:**
- Mostrar postos de combustível próximos no mapa
- Atualizar a lista de melhores ofertas baseado na sua localização
- Calcular distâncias exatas

### 2. **📱 Sobreposição de Tela (Overlay)**
- **SYSTEM_ALERT_WINDOW** - Desenhar sobre outros apps

**Para que serve:**
- Mostrar o semáforo de valores sobre o Uber e 99
- Exibir o popup com análise da corrida

### 3. **♿ Acessibilidade (Accessibility)**
- **BIND_ACCESSIBILITY_SERVICE** - Ler informações na tela

**Para que serve:**
- Ler automaticamente os dados das corridas no Uber e 99
- Capturar valor, distância e tempo da corrida
- Acionar o popup com análise

### 4. **🔔 Notificações**
- **POST_NOTIFICATIONS** - Mostrar notificações
- **FOREGROUND_SERVICE** - Rodar em segundo plano

**Para que serve:**
- Alertas de boas corridas
- Notificar quando o app está ativo

### 5. **Outras Permissões**
- **VIBRATE** - Vibrar ao detectar corrida
- **WAKE_LOCK** - Manter tela ligada
- **PACKAGE_USAGE_STATS** - Detectar quando Uber/99 estão abertos

---

## 🎯 Como Testar as Permissões

### **Teste 1: Localização no Mapa**

1. Abra o app
2. Vá em **Dashboard** → **Postos Próximos**
3. ✅ **Deve mostrar:** Sua localização exata no mapa com marcador azul
4. ✅ **Deve mostrar:** Lista de postos ordenados por distância
5. ✅ **Deve mostrar:** Distância em KM de cada posto

**Se NÃO funcionar:**
- Vá em **Configurações Android** → **Apps** → **CalculadoraGanhos** → **Permissões**
- Ative **Localização** → **Permitir sempre**

---

### **Teste 2: Semáforo de Valores (Popup sobre outros apps)**

1. No app, vá em **Configurações** → **Ferramentas** → **Semáforo**
2. Configure os valores (exemplo: verde > R$ 3/km)
3. Ative o **Modo Operação** (botão flutuante no canto)
4. Abra o **Uber** ou **99**
5. ✅ **Deve aparecer:** Popup flutuante sobre o app de corrida quando aparecer uma oferta

**Se NÃO funcionar:**
- Vá em **Configurações Android** → **Apps** → **CalculadoraGanhos** → **Permissões**
- Ative **Exibir sobre outros apps**

---

### **Teste 3: Leitura Automática de Corridas (Acessibilidade)**

1. Vá em **Configurações Android** → **Acessibilidade**
2. Procure por **CalculadoraGanhos** ou **Serviços Instalados**
3. Ative o serviço de acessibilidade do app
4. Abra o Uber ou 99
5. Quando aparecer uma corrida
6. ✅ **Deve aparecer:** Popup automático com análise (Boa/Média/Ruim)

**Se NÃO funcionar:**
- Verifique se o serviço de acessibilidade está **ATIVO**
- Reinicie o app
- Teste enviar uma corrida fake no Uber

---

## 🛠️ Configuração Manual (Se o popup não apareceu)

### Passo 1: Permissão de Localização
```
Configurações → Apps → CalculadoraGanhos → Permissões → Localização
▶️ Selecione: "Permitir sempre"
```

### Passo 2: Permissão de Sobreposição
```
Configurações → Apps → CalculadoraGanhos → Permissões → Exibir sobre outros apps
▶️ Ative o switch
```

### Passo 3: Serviço de Acessibilidade
```
Configurações → Acessibilidade → Serviços Instalados → CalculadoraGanhos
▶️ Ative o serviço
▶️ Aceite o aviso de segurança
```

### Passo 4: Desativar Otimização de Bateria
```
Configurações → Bateria → Otimização de bateria → CalculadoraGanhos
▶️ Selecione: "Não otimizar"
```

---

## 📋 Checklist de Permissões

Antes de testar, verifique que TODAS estão ativas:

- [  ] ✅ Localização (Permitir sempre)
- [  ] ✅ Exibir sobre outros apps
- [  ] ✅ Acessibilidade (Serviço ativo)
- [  ] ✅ Notificações
- [  ] ✅ Desativar otimização de bateria

---

## 🔄 Rebuildar o APK com as Novas Permissões

Para aplicar as mudanças, você precisa gerar um novo APK:

```powershell
# 1. Sincronizar as mudanças
npx cap sync android

# 2. Gerar novo APK
cd android
.\gradlew.bat assembleDebug

# 3. APK estará em:
android\app\build\outputs\apk\debug\app-debug.apk
```

Desinstale o APK antigo do celular e instale o novo!

---

## 🚨 Troubleshooting

### Problema: "App parou de funcionar"
**Solução:** Desinstale completamente e instale novamente

### Problema: "Localização não aparece no mapa"
**Solução:** 
1. Verifique se GPS está ligado no celular
2. Dê permissão de localização "sempre"
3. Abra Google Maps para confirmar que GPS funciona

### Problema: "Popup não aparece sobre Uber/99"
**Solução:**
1. Ative "Exibir sobre outros apps"
2. Ative "Acessibilidade"
3. Desative otimização de bateria
4. Reinicie o app

### Problema: "Semáforo not não lê as corridas"
**Solução:**
1. Vá em Acessibilidade e RE-ATIVE o serviço
2. Force o fechamento do Uber/99 e abra novamente
3. Teste com uma corrida de exemplo

---

## ✨ Próximos Passos

Após configurar TODAS as permissões:

1. ✅ Teste o mapa de postos (deve mostrar sua localização)
2. ✅ Ative o Modo Operação
3. ✅ Teste com Uber/99 abertos
4. ✅ Confirme que o popup aparece automaticamente

**O app agora deve funcionar 100% como esperado!** 🚗💚

---

## 📞 Dúvidas?

Se mesmo após seguir todos os passos algo não funcionar, verifique:
- Versão do Android (mínimo: Android 8.0)
- Se o APK foi instalado corretamente
- Se todas as 5 permissões da checklist estão ativas

---

**Última atualização:** 22/12/2025  
**Versão do App:** 1.0.0
