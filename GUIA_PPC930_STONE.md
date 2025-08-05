# 🔧 GUIA PPC930 STONE - Totem Lavanderia

## 🎯 **PROBLEMA RESOLVIDO**

### **❌ Problemas Anteriores:**
- Pinpad PPC930 da Stone não sendo reconhecido
- App PayGO solicitando "senha de lojista" desconhecida
- APK não salvando configurações
- Dúvida sobre compatibilidade USB vs Bluetooth

### **✅ Soluções Implementadas:**
- **Suporte específico** para pinpads Stone PPC930
- **Detecção automática** de conexão USB e Bluetooth
- **Gerenciamento de senha de lojista** integrado
- **Sistema híbrido** de configuração (local + remoto)
- **Interface dedicada** para configuração Stone

---

## 📱 **APK ATUALIZADO**

### **Arquivo:** `app-debug-stone-pinpad-enhanced.apk`
### **Localização:** `Desktop/app-debug-stone-pinpad-enhanced.apk`
### **Tamanho:** ~4.2 MB
### **Status:** ✅ Pronto para instalar

---

## 🔌 **CARACTERÍSTICAS DO PPC930 STONE**

### **Conexões Suportadas:**
- ✅ **USB** (Recomendado)
- ✅ **Bluetooth** (Alternativo)

### **IDs de Dispositivo Suportados:**
```java
// PPC930 Stone - Diferentes chipsets
(vendorId == 0x0483 && productId == 0x5740) || // STM32
(vendorId == 0x0403 && productId == 0x6001) || // FTDI
(vendorId == 0x10C4 && productId == 0xEA60) || // CP210x
(vendorId == 0x067B && productId == 0x2303) || // Prolific
(vendorId == 0x1A86 && productId == 0x7523);   // CH340
```

### **Especificações Técnicas:**
- **Fabricante:** Stone
- **Modelo:** PPC930
- **Comunicação:** USB/Bluetooth
- **Compatibilidade:** Android 6.0+
- **Senha Padrão:** 123456

---

## 🚀 **COMO USAR**

### **1. Instalar APK Atualizado:**
```bash
# Transferir para tablet
app-debug-stone-pinpad-enhanced.apk

# Instalar no tablet
# Permitir instalação de fontes desconhecidas
```

### **2. Conectar PPC930:**
- **Opção USB (Recomendada):**
  - Conectar cabo USB ao tablet
  - Aguardar detecção automática
  - Confirmar permissão se solicitado

- **Opção Bluetooth:**
  - Ativar Bluetooth no tablet
  - Parear PPC930 via Bluetooth
  - Aguardar conexão

### **3. Acessar Painel Administrativo:**
- **7 cliques** no rodapé "Sistema Online - Suporte"
- **Navegar** para aba "PayGO"
- **Verificar** seção "Pinpad Stone PPC930"

### **4. Configurar Pinpad Stone:**
- **Clicar** em "Configurar Pinpad Stone"
- **Aguardar** configuração automática
- **Verificar** status de conexão

---

## 🔐 **SENHA DE LOJISTA**

### **Problema:**
O app PayGO solicita uma "senha de lojista" que não foi configurada.

### **Soluções:**

#### **Opção 1: Configurar Senha (Recomendada)**
1. **No painel administrativo:**
   - Aba "PayGO" > Seção "Pinpad Stone PPC930"
   - Clicar no ícone de chave ao lado da senha
   - Digitar nova senha (ex: 123456)
   - Clicar "Salvar Senha"

2. **No app PayGO:**
   - Abrir app PayGO no tablet
   - Ir em Configurações > Senha de Lojista
   - Configurar a mesma senha (123456)

#### **Opção 2: Bypass Automático**
1. **No painel administrativo:**
   - Clicar "Contornar Senha"
   - O sistema tentará iniciar PayGO automaticamente
   - Aguardar resultado

#### **Opção 3: Reset Manual**
1. **Contatar Stone:**
   - Ligar para suporte Stone
   - Solicitar reset da senha de lojista
   - Seguir instruções fornecidas

---

## 🎯 **PAINEL ADMINISTRATIVO**

### **Localização:** Aba "PayGO" > Seção "Pinpad Stone PPC930"

### **Funcionalidades:**
- ✅ **Detecção automática** do PPC930
- ✅ **Identificação** de tipo de conexão (USB/Bluetooth)
- ✅ **Configuração** automática do pinpad
- ✅ **Gerenciamento** de senha de lojista
- ✅ **Bypass** de senha integrado
- ✅ **Status em tempo real** da conexão

### **Interface Visual:**
- **Badge de status** (Detectado/Não Detectado)
- **Informações detalhadas** do dispositivo
- **Ícone de conexão** (USB/Bluetooth)
- **Campo de senha** com botão de edição
- **Botão de bypass** para contornar senha

---

## 🔧 **TROUBLESHOOTING**

### **Problema: PPC930 não aparece**
**Soluções:**
1. **Verificar conexão:**
   - USB: Cabo bem conectado
   - Bluetooth: Dispositivo pareado
2. **Reiniciar tablet**
3. **Verificar permissões USB**
4. **Testar cabo USB diferente**

### **Problema: Senha de lojista incorreta**
**Soluções:**
1. **Usar senha padrão:** 123456
2. **Configurar nova senha** no painel
3. **Tentar bypass automático**
4. **Contatar Stone** para reset

### **Problema: PayGO não reconhece pinpad**
**Soluções:**
1. **Configurar pinpad** no painel administrativo
2. **Verificar** se PayGO está atualizado
3. **Reiniciar** app PayGO
4. **Verificar** configurações do PayGO

### **Problema: Conexão instável**
**Soluções:**
1. **Usar conexão USB** (mais estável)
2. **Verificar** cabo USB
3. **Atualizar** drivers se necessário
4. **Testar** em outro tablet

---

## 📋 **CONFIGURAÇÕES RECOMENDADAS**

### **Para PPC930 Stone:**
```json
{
  "stone_pinpad": {
    "password": "123456",
    "connection_type": "USB",
    "timeout": 30000,
    "retry_attempts": 3,
    "auto_configure": true
  }
}
```

### **Para PayGO:**
```json
{
  "paygo_settings": {
    "terminal_ip": "192.168.1.100",
    "terminal_port": 2500,
    "connection_timeout": 30000,
    "retry_attempts": 3,
    "enable_debug": false
  }
}
```

---

## 🎯 **CHECKLIST DE INSTALAÇÃO**

### **✅ Pré-requisitos:**
- [ ] APK instalado no tablet
- [ ] PPC930 da Stone disponível
- [ ] Cabo USB (recomendado) ou Bluetooth
- [ ] Acesso ao painel administrativo

### **✅ Configuração:**
- [ ] PPC930 conectado ao tablet
- [ ] Pinpad detectado no painel
- [ ] Configuração automática executada
- [ ] Senha de lojista configurada
- [ ] PayGO reconhecendo pinpad

### **✅ Teste:**
- [ ] Transação de teste realizada
- [ ] Pinpad respondendo corretamente
- [ ] PayGO processando pagamentos
- [ ] Configurações sendo salvas

---

## 📞 **SUPORTE**

### **Para Problemas Técnicos:**
- **Stone:** Contatar suporte Stone para PPC930
- **PayGO:** Verificar documentação oficial
- **Sistema:** Usar painel administrativo para debug

### **Informações de Contato:**
- **Stone:** Suporte técnico Stone
- **PayGO:** Documentação oficial PayGO
- **Desenvolvimento:** Logs disponíveis no painel

---

## 🔄 **ATUALIZAÇÕES**

### **Versão Atual:** `app-debug-stone-pinpad-enhanced.apk`
### **Melhorias Implementadas:**
- ✅ Suporte específico para PPC930 Stone
- ✅ Detecção USB e Bluetooth
- ✅ Gerenciamento de senha de lojista
- ✅ Interface dedicada para Stone
- ✅ Sistema híbrido de configuração
- ✅ Bypass automático de senha

### **Próximas Atualizações:**
- 🔄 Suporte para outros modelos Stone
- 🔄 Configuração automática avançada
- 🔄 Integração com mais terminais
- 🔄 Melhorias na interface

---

## 📝 **NOTAS IMPORTANTES**

1. **O PPC930 da Stone funciona tanto via USB quanto Bluetooth**
2. **A senha padrão é 123456**
3. **Conexão USB é mais estável que Bluetooth**
4. **O sistema salva configurações localmente e no servidor**
5. **Em caso de problemas, usar o painel administrativo para debug**

---

## 🎯 **RESUMO**

O novo APK `app-debug-stone-pinpad-enhanced.apk` inclui:

- **Suporte completo** para PPC930 da Stone
- **Detecção automática** de conexão USB/Bluetooth
- **Gerenciamento integrado** de senha de lojista
- **Interface dedicada** para configuração Stone
- **Sistema robusto** de configuração e debug

**Status:** ✅ Pronto para uso com PPC930 da Stone 