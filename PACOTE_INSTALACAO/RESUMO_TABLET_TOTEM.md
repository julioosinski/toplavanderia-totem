# 📱 RESUMO - Tablet Android como Totem

## 🎯 **RESPOSTA DIRETA À SUA PERGUNTA**

### **Arquivos que você precisa transferir para o tablet:**
1. **APK da aplicação** (arquivo principal)
2. **Configurações de rede** (Wi-Fi)
3. **Configurações PayGO** (terminal de pagamento)

### **Como acessar o programa:**
1. **Instale o APK** no tablet
2. **Configure modo kiosk** para funcionar como totem
3. **Acesse diretamente** pelo ícone do app

---

## 📋 **PASSO A PASSO RÁPIDO**

### **1. Gerar o APK**
```bash
# No computador de desenvolvimento
npm install
npm run build
npx cap sync android
npx cap run android --prod
```

### **2. Transferir para o Tablet**
- **Arquivo:** `android/app/build/outputs/apk/release/app-release.apk`
- **Método:** USB, Email, Google Drive, etc.

### **3. Instalar no Tablet**
- Ative "Fontes desconhecidas" nas configurações
- Abra o APK e instale
- Conceda permissões necessárias

### **4. Configurar Modo Totem**
- **Opção 1:** Modo kiosk nativo do Android
- **Opção 2:** App de terceiros (Kiosk Browser, SureLock)
- **Opção 3:** Configuração manual

### **5. Configurar Rede**
- Conecte à Wi-Fi da lavanderia
- Configure IP estático (recomendado)
- Teste conectividade

### **6. Configurar PayGO**
- Acesse modo administrador (toque 5x no logo)
- Configure IP e porta do terminal
- Teste conexão

---

## 🔧 **CONFIGURAÇÕES ESSENCIAIS**

### **Rede Wi-Fi:**
- **SSID:** Nome da rede da lavanderia
- **IP Estático:** 192.168.1.50 (exemplo)
- **Gateway:** 192.168.1.1
- **DNS:** 8.8.8.8

### **Terminal PayGO:**
- **IP:** 192.168.1.100 (exemplo)
- **Porta:** 2500
- **Timeout:** 30000ms

### **Modo Administrador:**
- **PIN Padrão:** 1234
- **Acesso:** Toque 5x no logo do app

---

## ⚠️ **REQUISITOS DO TABLET**

- **Android 7.0+**
- **Mínimo 2GB RAM**
- **Mínimo 500MB espaço**
- **Conexão Wi-Fi estável**
- **Chrome WebView atualizado**

---

## 🚨 **PROBLEMAS COMUNS**

| Problema | Solução |
|----------|---------|
| App não carrega | Verificar internet, limpar cache |
| PayGO não conecta | Verificar IP/porta, testar ping |
| Modo kiosk falha | Reiniciar, reconfigurar |
| Tela escura | Configurar "Manter tela ligada" |

---

## 📞 **SUPORTE**

- **Guia Completo:** `GUIDE_TABLET_ANDROID_TOTEM.md`
- **Script de Build:** `build-android-totem.sh`
- **Configuração:** `tablet-config.json`

---

## ✅ **CHECKLIST FINAL**

- [ ] APK gerado e transferido
- [ ] App instalado no tablet
- [ ] Modo kiosk ativado
- [ ] Wi-Fi configurado
- [ ] PayGO conectado
- [ ] Teste de transação realizado
- [ ] PIN administrativo definido

---

**🎯 RESULTADO:** O tablet funcionará como um totem profissional para a lavanderia, permitindo que clientes façam pagamentos e reservem máquinas de forma autônoma. 