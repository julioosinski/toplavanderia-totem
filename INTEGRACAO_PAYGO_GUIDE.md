# 🔗 GUIA DE INTEGRAÇÃO PAYGO - Sistema Totem Lavanderia

## 📋 **VISÃO GERAL**

### **Kit PayGO Recebido:**
- **Localização:** `C:\Users\ideapad GAMING\Desktop\Kit-PayGo-Android-v4.1.50.5`
- **Versão:** v4.1.50.5
- **Ambientes:** Desenvolvimento e Produção

### **Estrutura do Kit:**
```
Kit-PayGo-Android-v4.1.50.5/
├── Kit-PayGo-Android-v4.1.50.5/
│   ├── Desenvolvimento/
│   │   ├── Interface Automação (AAR)/
│   │   └── Printer (AAR)/
│   └── Produção/
│       ├── Interface Automação (AAR)/
│       └── Printer (AAR)/
```

---

## 🚀 **PASSOS PARA INTEGRAÇÃO**

### **1. Preparação do Ambiente**

#### **1.1 Copiar Bibliotecas AAR:**
```bash
# Copiar bibliotecas para o projeto Android
cp "C:\Users\ideapad GAMING\Desktop\Kit-PayGo-Android-v4.1.50.5\Kit-PayGo-Android-v4.1.50.5\Desenvolvimento\Interface Automação (AAR)\*.aar" android/app/libs/
cp "C:\Users\ideapad GAMING\Desktop\Kit-PayGo-Android-v4.1.50.5\Kit-PayGo-Android-v4.1.50.5\Desenvolvimento\Printer (AAR)\*.aar" android/app/libs/
```

#### **1.2 Configurar Gradle:**
Adicionar no arquivo `android/app/build.gradle`:
```gradle
dependencies {
    // PayGO Integration
    implementation fileTree(dir: 'libs', include: ['*.aar'])
    
    // Outras dependências existentes...
}
```

### **2. Configuração do Capacitor**

#### **2.1 Criar Plugin PayGO:**
Criar arquivo `android/app/src/main/java/com/toplavanderia/PayGOPlugin.java`:

```java
package com.toplavanderia;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "PayGO")
public class PayGOPlugin extends Plugin {

    @PluginMethod
    public void initializePayGO(PluginCall call) {
        try {
            // Inicializar PayGO
            // Implementar lógica de inicialização
            JSObject result = new JSObject();
            result.put("success", true);
            result.put("message", "PayGO inicializado com sucesso");
            call.resolve(result);
        } catch (Exception e) {
            call.reject("Erro ao inicializar PayGO: " + e.getMessage());
        }
    }

    @PluginMethod
    public void processPayment(PluginCall call) {
        try {
            // Processar pagamento
            // Implementar lógica de pagamento
            JSObject result = new JSObject();
            result.put("success", true);
            result.put("transactionId", "TXN123456");
            call.resolve(result);
        } catch (Exception e) {
            call.reject("Erro ao processar pagamento: " + e.getMessage());
        }
    }
}
```

### **3. Integração no React/TypeScript**

#### **3.1 Criar Hook PayGO:**
Criar arquivo `src/hooks/usePayGOIntegration.ts`:

```typescript
import { useEffect, useState } from 'react';

interface PayGOConfig {
  merchantId: string;
  terminalId: string;
  environment: 'development' | 'production';
}

interface PaymentResult {
  success: boolean;
  transactionId?: string;
  error?: string;
}

export const usePayGOIntegration = (config: PayGOConfig) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const initializePayGO = async () => {
    try {
      // Chamar plugin nativo
      const result = await (window as any).PayGO.initializePayGO();
      setIsInitialized(result.success);
      return result;
    } catch (error) {
      console.error('Erro ao inicializar PayGO:', error);
      return { success: false, error: error.message };
    }
  };

  const processPayment = async (amount: number, description: string): Promise<PaymentResult> => {
    try {
      setIsProcessing(true);
      
      // Chamar plugin nativo
      const result = await (window as any).PayGO.processPayment({
        amount,
        description,
        config
      });
      
      return result;
    } catch (error) {
      console.error('Erro ao processar pagamento:', error);
      return { success: false, error: error.message };
    } finally {
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    initializePayGO();
  }, []);

  return {
    isInitialized,
    isProcessing,
    processPayment,
    initializePayGO
  };
};
```

#### **3.2 Integrar no Componente de Pagamento:**
Atualizar `src/components/payment/PayGOPayment.tsx`:

```typescript
import React, { useState } from 'react';
import { usePayGOIntegration } from '../../hooks/usePayGOIntegration';

interface PayGOPaymentProps {
  amount: number;
  onSuccess: (transactionId: string) => void;
  onError: (error: string) => void;
}

export const PayGOPayment: React.FC<PayGOPaymentProps> = ({
  amount,
  onSuccess,
  onError
}) => {
  const [status, setStatus] = useState<string>('');

  const payGOConfig = {
    merchantId: 'SEU_MERCHANT_ID',
    terminalId: 'SEU_TERMINAL_ID',
    environment: 'development' as const
  };

  const { isInitialized, isProcessing, processPayment } = usePayGOIntegration(payGOConfig);

  const handlePayment = async () => {
    try {
      setStatus('Processando pagamento...');
      
      const result = await processPayment(amount, 'Lavanderia - Pagamento');
      
      if (result.success) {
        setStatus('Pagamento aprovado!');
        onSuccess(result.transactionId!);
      } else {
        setStatus('Erro no pagamento');
        onError(result.error || 'Erro desconhecido');
      }
    } catch (error) {
      setStatus('Erro no pagamento');
      onError(error.message);
    }
  };

  if (!isInitialized) {
    return <div>Inicializando PayGO...</div>;
  }

  return (
    <div className="paygo-payment">
      <h3>Pagamento PayGO</h3>
      <p>Valor: R$ {amount.toFixed(2)}</p>
      <button 
        onClick={handlePayment}
        disabled={isProcessing}
        className="payment-button"
      >
        {isProcessing ? 'Processando...' : 'Pagar com PayGO'}
      </button>
      {status && <p className="status">{status}</p>}
    </div>
  );
};
```

### **4. Configuração do Ambiente**

#### **4.1 Variáveis de Ambiente:**
Criar arquivo `src/config/paygo.ts`:

```typescript
export const PAYGO_CONFIG = {
  development: {
    merchantId: 'DEV_MERCHANT_ID',
    terminalId: 'DEV_TERMINAL_ID',
    apiUrl: 'https://dev-api.paygo.com',
    timeout: 30000
  },
  production: {
    merchantId: 'PROD_MERCHANT_ID',
    terminalId: 'PROD_TERMINAL_ID',
    apiUrl: 'https://api.paygo.com',
    timeout: 30000
  }
};

export const getPayGOConfig = (environment: 'development' | 'production') => {
  return PAYGO_CONFIG[environment];
};
```

### **5. Testes e Validação**

#### **5.1 Teste de Inicialização:**
```typescript
// Teste básico de inicialização
const testPayGOInitialization = async () => {
  const config = getPayGOConfig('development');
  const payGO = usePayGOIntegration(config);
  
  const result = await payGO.initializePayGO();
  console.log('Resultado inicialização:', result);
};
```

#### **5.2 Teste de Pagamento:**
```typescript
// Teste de pagamento
const testPayment = async () => {
  const config = getPayGOConfig('development');
  const payGO = usePayGOIntegration(config);
  
  const result = await payGO.processPayment(10.50, 'Teste de pagamento');
  console.log('Resultado pagamento:', result);
};
```

---

## 🔧 **CONFIGURAÇÕES ESPECÍFICAS**

### **1. Permissões Android:**
Adicionar no `android/app/src/main/AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
<uses-permission android:name="android.permission.BLUETOOTH" />
<uses-permission android:name="android.permission.BLUETOOTH_ADMIN" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
```

### **2. Configuração do Terminal:**
```typescript
// Configurações específicas do terminal PayGO
const terminalConfig = {
  model: 'PAYGO_TERMINAL_MODEL',
  serialNumber: 'TERMINAL_SERIAL',
  firmwareVersion: 'v4.1.50.5',
  communicationType: 'BLUETOOTH', // ou 'USB'
  timeout: 30000
};
```

### **3. Tratamento de Erros:**
```typescript
const handlePayGOError = (error: any) => {
  switch (error.code) {
    case 'CONNECTION_ERROR':
      return 'Erro de conexão com o terminal';
    case 'TIMEOUT_ERROR':
      return 'Timeout na operação';
    case 'CANCELLED_ERROR':
      return 'Operação cancelada pelo usuário';
    default:
      return 'Erro desconhecido: ' + error.message;
  }
};
```

---

## 📋 **CHECKLIST DE INTEGRAÇÃO**

### **✅ Preparação:**
- [ ] Copiar bibliotecas AAR para `android/app/libs/`
- [ ] Configurar dependências no `build.gradle`
- [ ] Adicionar permissões no `AndroidManifest.xml`

### **✅ Desenvolvimento:**
- [ ] Criar plugin PayGO nativo
- [ ] Implementar hook React/TypeScript
- [ ] Criar componente de pagamento
- [ ] Configurar variáveis de ambiente

### **✅ Testes:**
- [ ] Testar inicialização do PayGO
- [ ] Testar processamento de pagamento
- [ ] Testar tratamento de erros
- [ ] Testar em dispositivo físico

### **✅ Produção:**
- [ ] Configurar ambiente de produção
- [ ] Testar com terminal real
- [ ] Validar transações
- [ ] Documentar procedimentos

---

## 🚨 **TROUBLESHOOTING**

### **Problemas Comuns:**

#### **1. Erro de Biblioteca não encontrada:**
```bash
# Verificar se as bibliotecas AAR estão no local correto
ls android/app/libs/*.aar
```

#### **2. Erro de Permissão:**
```xml
<!-- Verificar se todas as permissões estão no AndroidManifest.xml -->
<uses-permission android:name="android.permission.BLUETOOTH" />
```

#### **3. Erro de Conexão:**
- Verificar se o terminal está ligado
- Verificar se o Bluetooth está ativo
- Verificar se o terminal está no modo de descoberta

#### **4. Erro de Timeout:**
- Aumentar o timeout nas configurações
- Verificar a qualidade da conexão
- Verificar se o terminal está respondendo

---

## 📞 **SUPORTE**

### **Documentação PayGO:**
- **Manual do Kit:** Verificar documentação incluída no kit
- **Suporte Técnico:** Contatar fornecedor do PayGO
- **Comunidade:** Fóruns e grupos de desenvolvedores

### **Logs e Debug:**
```typescript
// Habilitar logs detalhados
const enableDebugLogs = () => {
  console.log('PayGO Debug Mode: ON');
  // Implementar logs detalhados
};
```

---

**🎯 INTEGRAÇÃO PAYGO - SISTEMA TOTEM LAVANDERIA**

**📱 PRONTO PARA IMPLEMENTAR COM O KIT RECEBIDO!** 