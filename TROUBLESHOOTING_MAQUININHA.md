# 🔧 TROUBLESHOOTING - Maquininha não reconhecida no Tablet

## 🚨 **PROBLEMA IDENTIFICADO**
O tablet não está reconhecendo a maquininha de cartão PayGO.

---

## 🔍 **DIAGNÓSTICO PASSO A PASSO**

### **1. VERIFICAÇÃO HARDWARE**

#### **A) Conexão Física:**
```bash
# Verificar se o cabo USB está conectado
- Desconectar e reconectar o cabo
- Testar com outro cabo USB
- Verificar se a porta USB do tablet funciona
- Testar com outro dispositivo USB
```

#### **B) Maquininha:**
```bash
# Verificar status da maquininha
- Está ligada? (LED aceso)
- Bateria carregada?
- Tela funcionando?
- Testar em outro dispositivo
```

### **2. VERIFICAÇÃO SOFTWARE**

#### **A) App PayGO:**
```bash
# Verificar instalação
- App PayGO está instalado?
- Versão mais recente?
- Permissões concedidas?
- App funcionando independentemente?
```

#### **B) Permissões Android:**
```xml
<!-- Verificar se estas permissões estão no AndroidManifest.xml -->
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
<uses-permission android:name="android.permission.BLUETOOTH" />
<uses-permission android:name="android.permission.BLUETOOTH_ADMIN" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
```

### **3. TESTES ESPECÍFICOS**

#### **A) Teste USB:**
```bash
# Verificar dispositivos USB conectados
adb devices
adb shell lsusb
```

#### **B) Teste Bluetooth:**
```bash
# Verificar dispositivos Bluetooth
adb shell dumpsys bluetooth
```

#### **C) Teste App PayGO:**
```bash
# Verificar se o app PayGO funciona
- Abrir app PayGO
- Testar pagamento direto no app
- Verificar configurações do terminal
```

---

## 🛠️ **SOLUÇÕES ESPECÍFICAS**

### **SOLUÇÃO 1: Reinstalar App PayGO**
```bash
# 1. Desinstalar app PayGO
adb uninstall br.com.setis.paygo

# 2. Baixar versão mais recente
# 3. Instalar novamente
adb install PayGO.apk

# 4. Configurar permissões
adb shell pm grant br.com.setis.paygo android.permission.BLUETOOTH
adb shell pm grant br.com.setis.paygo android.permission.ACCESS_FINE_LOCATION
```

### **SOLUÇÃO 2: Configurar Terminal PayGO**
```bash
# 1. Abrir app PayGO
# 2. Ir em Configurações
# 3. Configurar terminal:
   - Modelo: [Seu modelo]
   - Serial: [Número de série]
   - Tipo de conexão: USB/Bluetooth
   - Timeout: 30 segundos
```

### **SOLUÇÃO 3: Verificar Bibliotecas AAR**
```bash
# Verificar se as bibliotecas estão no local correto
ls android/app/libs/
# Deve mostrar: InterfaceAutomacao-v2.1.0.6.aar
```

### **SOLUÇÃO 4: Recompilar App**
```bash
# 1. Limpar build
cd android
./gradlew clean

# 2. Recompilar
./gradlew assembleDebug

# 3. Instalar no tablet
adb install app-debug.apk
```

---

## 🔧 **CONFIGURAÇÕES AVANÇADAS**

### **1. Configurar USB Debugging:**
```bash
# 1. Ativar modo desenvolvedor no tablet
# 2. Ativar USB Debugging
# 3. Conectar tablet via USB
# 4. Verificar conexão
adb devices
```

### **2. Configurar Permissões USB:**
```java
// No PayGOPlugin.java, verificar:
private void requestUSBPermissionForDevice(UsbDevice device) {
    if (!usbManager.hasPermission(device)) {
        PendingIntent permissionIntent = PendingIntent.getBroadcast(
            getContext(), 0, new Intent(ACTION_USB_PERMISSION), 
            PendingIntent.FLAG_IMMUTABLE
        );
        usbManager.requestPermission(device, permissionIntent);
    }
}
```

### **3. Configurar Timeout USB:**
```typescript
// No usePayGOIntegration.ts
const config = {
  usbTimeout: 30000, // 30 segundos
  usbRetryAttempts: 3,
  usbEnabled: true
};
```

---

## 📱 **TESTES ESPECÍFICOS POR MODELO**

### **Stone Pinpad:**
```bash
# Vendor ID: 0x0483
# Product ID: 0x5740
adb shell lsusb | grep 0483
```

### **PayGO Terminal:**
```bash
# Verificar se o terminal está no modo de descoberta
# Configurar PIN de lojista
# Testar comunicação via app PayGO
```

### **Outros Terminais:**
```bash
# Verificar documentação específica do modelo
# Configurar drivers específicos se necessário
```

---

## 🚨 **PROBLEMAS COMUNS E SOLUÇÕES**

### **Problema 1: "Dispositivo não reconhecido"**
```bash
# Solução:
1. Verificar cabo USB
2. Testar em outro dispositivo
3. Verificar drivers
4. Reinstalar app PayGO
```

### **Problema 2: "Permissão negada"**
```bash
# Solução:
1. Verificar permissões no AndroidManifest.xml
2. Conceder permissões manualmente
3. Reinstalar app
```

### **Problema 3: "Timeout na conexão"**
```bash
# Solução:
1. Aumentar timeout no código
2. Verificar se terminal está ligado
3. Verificar tipo de conexão (USB/Bluetooth)
```

### **Problema 4: "App PayGO não funciona"**
```bash
# Solução:
1. Reinstalar app PayGO
2. Verificar versão compatível
3. Configurar terminal no app
4. Testar pagamento direto no app
```

---

## 📞 **SUPORTE TÉCNICO**

### **Logs de Debug:**
```bash
# Habilitar logs detalhados
adb logcat | grep PayGO
adb logcat | grep USB
```

### **Informações do Sistema:**
```bash
# Coletar informações do tablet
adb shell getprop ro.product.model
adb shell getprop ro.build.version.release
adb shell getprop ro.build.version.sdk
```

### **Contatos:**
- **Suporte PayGO:** [Contato fornecedor]
- **Documentação:** Kit-PayGo-Android-v4.1.50.5
- **Logs:** Verificar logs do app para detalhes específicos

---

## ✅ **CHECKLIST FINAL**

### **Antes de testar:**
- [ ] App PayGO instalado e funcionando
- [ ] Terminal ligado e configurado
- [ ] Cabo USB funcionando
- [ ] Permissões concedidas
- [ ] App recompilado com integração

### **Testes obrigatórios:**
- [ ] Teste direto no app PayGO
- [ ] Teste via integração do app
- [ ] Teste de pagamento real
- [ ] Verificação de logs

---

**🎯 RESULTADO ESPERADO:**
Maquininha reconhecida e funcionando para processar pagamentos!

**📱 PRONTO PARA USO EM PRODUÇÃO!** 