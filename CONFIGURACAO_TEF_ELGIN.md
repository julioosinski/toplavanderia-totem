# 🔧 CONFIGURAÇÃO TEF ELGIN - Parâmetros Padrão

## 🎯 **CONFIGURAÇÕES PADRÃO**

### **📡 Conexão TCP/IP:**
```
IP do Terminal: 192.168.1.100
Porta: 4096
Protocolo: TCP/IP
```

### **⏱️ Timeouts e Retry:**
```
Timeout: 30000ms (30 segundos)
Tentativas de Retry: 3
Delay entre Tentativas: 2000ms (2 segundos)
```

### **🔑 Autenticação:**
```
Chave de Automação: TEF_ELGIN_KEY
Merchant ID: TEF_MERCHANT_ID
Terminal ID: TEF_TERMINAL_ID
```

---

## 📋 **PARÂMETROS CONFIGURÁVEIS**

### **1. IP do Terminal TEF:**
- **Padrão:** `192.168.1.100`
- **Descrição:** Endereço IP do terminal TEF na rede local
- **Exemplos válidos:**
  - `192.168.1.100`
  - `10.0.0.50`
  - `172.16.1.25`

### **2. Porta:**
- **Padrão:** `4096`
- **Descrição:** Porta TCP para comunicação com o TEF
- **Faixa válida:** `1` a `65535`

### **3. Timeout:**
- **Padrão:** `30000ms` (30 segundos)
- **Descrição:** Tempo máximo para aguardar resposta
- **Mínimo recomendado:** `1000ms`
- **Máximo recomendado:** `60000ms`

### **4. Tentativas de Retry:**
- **Padrão:** `3`
- **Descrição:** Número de tentativas em caso de falha
- **Mínimo:** `1`
- **Máximo recomendado:** `5`

### **5. Delay entre Tentativas:**
- **Padrão:** `2000ms` (2 segundos)
- **Descrição:** Tempo de espera entre tentativas
- **Mínimo:** `100ms`
- **Máximo recomendado:** `5000ms`

---

## 🔧 **CONFIGURAÇÕES ESPECÍFICAS**

### **Terminal TEF Elgin:**
```
Modelo: TEF_ELGIN_TERMINAL
Tipo de Comunicação: TCP/IP
Firmware: v1.0.0
Timeout de Conexão: 10000ms (10 segundos)
Timeout de Leitura: 15000ms (15 segundos)
Timeout de Escrita: 10000ms (10 segundos)
```

### **Dados da Empresa:**
```
Aplicação: Top Lavanderia
Versão: 1.0.0
Estabelecimento: Lavanderia
CNPJ: 12345678901234
IE: 123456789
Usuário: ADMIN
Versão AC: v1.0.0
```

---

## 🚨 **TROUBLESHOOTING**

### **Problemas Comuns:**

#### **1. Erro de Conexão:**
- **Causa:** IP incorreto ou terminal desligado
- **Solução:** Verificar IP e status do terminal

#### **2. Timeout:**
- **Causa:** Rede lenta ou terminal ocupado
- **Solução:** Aumentar timeout ou verificar rede

#### **3. Porta Bloqueada:**
- **Causa:** Firewall ou porta incorreta
- **Solução:** Verificar porta 4096 e firewall

#### **4. Múltiplas Falhas:**
- **Causa:** Problemas de rede persistentes
- **Solução:** Verificar conectividade de rede

---

## 📱 **COMO CONFIGURAR NO SISTEMA**

### **1. Acessar Painel Administrativo:**
- Fazer 7 cliques no texto "Sistema Online - Suporte" no rodapé

### **2. Navegar para Configurações TEF:**
- Ir para aba "TEF" ou "Configurações"

### **3. Preencher Parâmetros:**
```
IP do Terminal: [IP do seu TEF]
Porta: 4096
Timeout: 30000
Tentativas de Retry: 3
Delay entre Tentativas: 2000
```

### **4. Testar Conexão:**
- Clicar em "Testar Conexão"
- Verificar se a conexão é bem-sucedida

### **5. Salvar Configuração:**
- Clicar em "Salvar Configuração"
- Reiniciar aplicativo se necessário

---

## ✅ **CHECKLIST DE CONFIGURAÇÃO**

### **✅ Preparação:**
- [ ] **Terminal TEF** ligado e funcionando
- [ ] **IP do terminal** identificado
- [ ] **Rede local** configurada
- [ ] **Porta 4096** liberada

### **✅ Configuração:**
- [ ] **IP correto** inserido
- [ ] **Porta 4096** configurada
- [ ] **Timeout 30000ms** definido
- [ ] **3 tentativas** de retry
- [ ] **2000ms** de delay

### **✅ Teste:**
- [ ] **Conexão testada** com sucesso
- [ ] **Configuração salva**
- [ ] **Sistema reiniciado** se necessário

---

## 🎯 **VALORES RECOMENDADOS**

### **Para Rede Local (Wi-Fi):**
```
IP: 192.168.1.100
Porta: 4096
Timeout: 30000ms
Retry: 3 tentativas
Delay: 2000ms
```

### **Para Rede Cabo (Ethernet):**
```
IP: 192.168.1.100
Porta: 4096
Timeout: 15000ms
Retry: 2 tentativas
Delay: 1000ms
```

### **Para Rede Lenta:**
```
IP: 192.168.1.100
Porta: 4096
Timeout: 60000ms
Retry: 5 tentativas
Delay: 5000ms
```

---

**🔧 CONFIGURAÇÃO TEF ELGIN - PRONTA PARA USO!**

**📱 PARÂMETROS PADRÃO DEFINIDOS!**

**✅ SISTEMA CONFIGURADO!** 