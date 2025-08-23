# 🚀 SOLUÇÃO RÁPIDA - Maquininha não reconhecida

## 🎯 **PROBLEMA:**
Seu tablet não está reconhecendo a maquininha de cartão PayGO.

---

## ⚡ **SOLUÇÃO EM 5 MINUTOS:**

### **1. VERIFICAÇÃO RÁPIDA (2 min):**
```bash
# Conecte o tablet via USB ao computador
# Execute o script de diagnóstico:
chmod +x diagnostico_maquininha.sh
./diagnostico_maquininha.sh
```

### **2. SOLUÇÕES IMEDIATAS:**

#### **A) Se o app PayGO não está instalado:**
```bash
# Baixar e instalar app PayGO
adb install PayGO.apk
```

#### **B) Se a maquininha não é detectada:**
```bash
# 1. Verificar cabo USB
# 2. Testar em outro dispositivo
# 3. Verificar se maquininha está ligada
```

#### **C) Se há problemas de permissão:**
```bash
# Conceder permissões manualmente
adb shell pm grant br.com.setis.paygo android.permission.BLUETOOTH
adb shell pm grant br.com.setis.paygo android.permission.ACCESS_FINE_LOCATION
```

### **3. RECOMPILAR APP (3 min):**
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

## 🔧 **TESTE RÁPIDO:**

### **1. Testar app PayGO independentemente:**
- Abrir app PayGO no tablet
- Configurar terminal
- Testar pagamento direto

### **2. Testar integração:**
- Abrir seu app no tablet
- Ir para tela de pagamento
- Verificar se maquininha é detectada

### **3. Verificar logs:**
```bash
# Ver logs em tempo real
adb logcat | grep PayGO
```

---

## 🚨 **SE NADA FUNCIONAR:**

### **1. Verificar Hardware:**
- ✅ Maquininha ligada?
- ✅ Cabo USB funcionando?
- ✅ Porta USB do tablet OK?
- ✅ Bateria da maquininha carregada?

### **2. Verificar Software:**
- ✅ App PayGO instalado?
- ✅ Versão mais recente?
- ✅ Permissões concedidas?
- ✅ Bluetooth ativo (se usar wireless)?

### **3. Testar em Outro Dispositivo:**
- Testar maquininha em outro tablet/celular
- Verificar se problema é específico do seu tablet

---

## 📞 **SUPORTE URGENTE:**

### **Contatos:**
- **Fornecedor PayGO:** [Contato específico]
- **Suporte Técnico:** [Contato técnico]
- **Documentação:** Kit-PayGo-Android-v4.1.50.5

### **Informações para Suporte:**
```bash
# Coletar informações do sistema
adb shell getprop ro.product.model
adb shell getprop ro.build.version.release
adb logcat -d | grep -i "paygo\|usb" > logs_paygo.txt
```

---

## ✅ **CHECKLIST FINAL:**

### **Antes de desistir:**
- [ ] App PayGO funcionando independentemente?
- [ ] Maquininha testada em outro dispositivo?
- [ ] Cabo USB testado?
- [ ] App recompilado com integração?
- [ ] Logs analisados?

### **Se tudo falhar:**
- [ ] Contatar fornecedor da maquininha
- [ ] Verificar garantia do equipamento
- [ ] Considerar troca de maquininha
- [ ] Testar modelo diferente

---

**🎯 RESULTADO ESPERADO:**
Maquininha reconhecida e funcionando em até 10 minutos!

**📱 PRONTO PARA USAR!** 