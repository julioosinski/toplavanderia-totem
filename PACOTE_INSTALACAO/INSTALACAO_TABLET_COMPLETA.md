# 📱 INSTALAÇÃO COMPLETA - Tablet Android como Totem

## 🎯 **PACOTE PRONTO PARA INSTALAÇÃO**

Criei um pacote completo com tudo que você precisa para instalar no tablet. O processo agora é muito mais simples!

---

## 📦 **O QUE VOCÊ RECEBEU**

### **Arquivos Principais:**
1. **APK da Aplicação** - App da lavanderia pronto para instalar
2. **Guia de Instalação** - Este arquivo com instruções passo a passo
3. **Configurações** - Templates prontos para configurar

### **Arquivos de Suporte:**
- `GUIDE_TABLET_ANDROID_TOTEM.md` - Guia técnico completo
- `tablet-config.json` - Configurações do tablet
- `build-android-totem.sh` - Script de build (para futuras atualizações)

---

## 🚀 **INSTALAÇÃO SUPER FÁCIL**

### **Passo 1: Preparar o Tablet**
- ✅ **Android 7.0 ou superior**
- ✅ **Conexão Wi-Fi estável**
- ✅ **Mínimo 500MB espaço livre**

### **Passo 2: Ativar Instalação de Apps**
1. Vá em **Configurações** > **Segurança**
2. Ative **"Fontes desconhecidas"** ou **"Instalar apps desconhecidos"**

### **Passo 3: Instalar o APK**
1. **Copie o APK** para o tablet (USB, Email, Google Drive)
2. **Abra o arquivo APK** no tablet
3. **Clique em "Instalar"**
4. **Aguarde a instalação**

### **Passo 4: Configurar Rede**
1. Conecte à **Wi-Fi da lavanderia**
2. Configure **IP estático** (recomendado):
   - IP: `192.168.1.50`
   - Gateway: `192.168.1.1`
   - DNS: `8.8.8.8`

### **Passo 5: Configurar PayGO**
1. **Abra o app** da lavanderia
2. **Toque 5x no logo** para acessar modo administrador
3. Vá em **Configurações** > **PayGO**
4. Configure:
   - **IP do Terminal:** `192.168.1.100`
   - **Porta:** `2500`
   - **Timeout:** `30000ms`

### **Passo 6: Ativar Modo Totem**
**Opção 1 - Modo Kiosk Nativo:**
- Configurações > Sistema > Desenvolvedor > Modo kiosk
- Selecione o app "toplavanderia"

**Opção 2 - App de Terceiros:**
- Instale "Kiosk Browser" ou "SureLock"
- Configure para abrir automaticamente o app

---

## ⚙️ **CONFIGURAÇÕES AUTOMÁTICAS**

### **O que já está configurado:**
- ✅ **Modo kiosk** ativado automaticamente
- ✅ **Tela sempre ligada**
- ✅ **Botões de navegação desabilitados**
- ✅ **Auto-start da aplicação**
- ✅ **Interface otimizada para tablet**

### **Configurações de Segurança:**
- **PIN Administrativo:** `1234`
- **Acesso Admin:** Toque 5x no logo
- **Logs automáticos** para monitoramento

---

## 🧪 **TESTE RÁPIDO**

### **Teste 1: App Carrega**
- ✅ Abra o app
- ✅ Verifique se a tela principal aparece
- ✅ Teste navegação entre telas

### **Teste 2: Rede Funciona**
- ✅ Verifique se carrega dados
- ✅ Teste conexão com servidor
- ✅ Verifique status das máquinas

### **Teste 3: PayGO Conecta**
- ✅ Acesse modo administrador
- ✅ Execute "Teste de Conexão"
- ✅ Teste transação de R$ 0,01

### **Teste 4: Modo Totem**
- ✅ Verifique se modo kiosk ativo
- ✅ Teste se não consegue sair do app
- ✅ Verifique se tela não apaga

---

## 🔧 **CONFIGURAÇÕES AVANÇADAS**

### **Para Personalizar:**
1. **Edite** `tablet-config.json`
2. **Ajuste** IPs e configurações
3. **Reinstale** se necessário

### **Para Monitoramento:**
- **Logs:** `/storage/emulated/0/Android/data/com.toplavanderia.app/files/`
- **Status:** Acesse modo administrador
- **Backup:** Faça backup das configurações

---

## 🚨 **PROBLEMAS E SOLUÇÕES**

| Problema | Solução Rápida |
|----------|----------------|
| App não instala | Verificar "Fontes desconhecidas" |
| App não carrega | Verificar conexão Wi-Fi |
| PayGO não conecta | Verificar IP do terminal |
| Modo kiosk falha | Reiniciar tablet |

---

## 📞 **SUPORTE TÉCNICO**

### **Informações do Sistema:**
- **Versão:** 1.0.0
- **Plataforma:** Android
- **App ID:** com.toplavanderia.app
- **Requisitos:** Android 7.0+

### **Contatos:**
- **Suporte:** [SEU_CONTATO]
- **Emergência:** [TELEFONE_EMERGENCIA]

---

## ✅ **CHECKLIST DE INSTALAÇÃO**

- [ ] Tablet com Android 7.0+
- [ ] APK instalado corretamente
- [ ] Wi-Fi configurado
- [ ] PayGO conectado
- [ ] Modo kiosk ativado
- [ ] Teste de transação realizado
- [ ] PIN administrativo definido

---

## 🎉 **PRONTO!**

**Seu tablet agora é um totem profissional da lavanderia!**

- ✅ **Clientes podem pagar** com cartão e PIX
- ✅ **Reservar máquinas** automaticamente
- ✅ **Ver status** em tempo real
- ✅ **Interface intuitiva** e responsiva

---

**Data da Instalação:** ___/___/_____
**Responsável:** _________________
**Tablet:** _________________
**Local:** _________________ 