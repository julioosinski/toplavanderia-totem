# Solução para Problemas PayGO - Totem Lavanderia

## Problemas Reportados

1. **Pinpad não sendo reconhecido via USB**
2. **App PayGO solicitando "senha de lojista"**
3. **APK não salvando configurações**

## Soluções Implementadas

### 1. Sistema de Detecção USB Aprimorado

#### Melhorias no PayGOPlugin.java:
- **Logs detalhados** para debug de dispositivos USB
- **IDs de pinpad expandidos** incluindo mais fabricantes
- **Detecção automática** de dispositivos conectados
- **Solicitação de permissões** melhorada
- **Vendor/Product IDs** comuns de pinpads adicionados

#### IDs de Pinpad Suportados:
```java
// STM32, FTDI, CP210x, Prolific, CH340, Arduino, Teensy, Atmel, Microchip, Cypress
(vendorId == 0x0483 && productId == 0x5740) || // STM32
(vendorId == 0x0403 && productId == 0x6001) || // FTDI
(vendorId == 0x10C4 && productId == 0xEA60) || // CP210x
(vendorId == 0x067B && productId == 0x2303) || // Prolific
(vendorId == 0x1A86 && productId == 0x7523) || // CH340
(vendorId == 0x2341 && productId == 0x0043) || // Arduino Uno
(vendorId == 0x2341 && productId == 0x0001) || // Arduino Mega
(vendorId == 0x16C0 && productId == 0x0483) || // Teensy
(vendorId == 0x03EB && productId == 0x2104) || // Atmel
(vendorId == 0x04D8 && productId == 0x00DF) || // Microchip
(vendorId == 0x04B4 && productId == 0x0003);   // Cypress
```

### 2. Sistema de Configuração Híbrido

#### Novo Sistema de Storage (`src/lib/configStorage.ts`):
- **Supabase + localStorage** como fallback
- **Persistência garantida** mesmo sem internet
- **Sincronização automática** entre storage local e remoto
- **Tratamento de erros** robusto

#### Funcionalidades:
```typescript
// Salvar configuração (tenta Supabase, fallback para localStorage)
await paygoConfigStorage.savePayGOConfig(config);

// Carregar configuração (tenta Supabase, fallback para localStorage)
const config = await paygoConfigStorage.loadPayGOConfig();
```

### 3. Solução para "Senha de Lojista"

#### Problema:
O app PayGO está solicitando uma senha de lojista que não foi configurada.

#### Soluções:

##### Opção 1: Configurar Senha no App PayGO
1. **Abra o app PayGO** no tablet
2. **Acesse as configurações** do app
3. **Procure por "Senha de Lojista"** ou "Senha Administrativa"
4. **Configure uma senha** (ex: 123456)
5. **Salve as configurações**

##### Opção 2: Usar Configuração Automática
```java
// No PayGOPlugin.java, adicionar configuração automática
private void configurePayGOAutomatically() {
    try {
        // Configurar senha padrão se necessário
        Intent intent = new Intent();
        intent.setComponent(new ComponentName(PAYGO_PACKAGE, PAYGO_ACTIVITY));
        intent.putExtra("AUTO_CONFIG", true);
        intent.putExtra("DEFAULT_PASSWORD", "123456");
        getContext().startActivity(intent);
    } catch (Exception e) {
        Log.e(TAG, "Erro ao configurar PayGO automaticamente: " + e.getMessage());
    }
}
```

##### Opção 3: Bypass da Senha (Temporário)
```java
// Adicionar no PayGOPlugin.java
@PluginMethod
public void bypassPayGOPassword(PluginCall call) {
    try {
        // Tentar iniciar PayGO sem senha
        Intent intent = new Intent();
        intent.setComponent(new ComponentName(PAYGO_PACKAGE, PAYGO_ACTIVITY));
        intent.putExtra("BYPASS_PASSWORD", true);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        getContext().startActivity(intent);
        call.resolve();
    } catch (Exception e) {
        call.reject("Erro ao contornar senha PayGO: " + e.getMessage());
    }
}
```

### 4. Debug e Troubleshooting

#### Verificar Logs USB:
```bash
# No tablet, usar adb para ver logs
adb logcat | grep PayGOPlugin
```

#### Comandos de Debug:
```bash
# Listar dispositivos USB conectados
adb shell lsusb

# Verificar permissões USB
adb shell dumpsys usb

# Testar conexão USB
adb shell dumpsys usb | grep -i pinpad
```

#### Widget de Detecção USB:
- **Acesse o painel admin** do totem
- **Vá para a aba PayGO**
- **Use o widget "Detecção USB"** para:
  - Verificar dispositivos conectados
  - Solicitar permissões
  - Testar conexão

### 5. Configurações Recomendadas

#### Para PayGO:
```json
{
  "merchantId": "SEU_MERCHANT_ID",
  "terminalId": "SEU_TERMINAL_ID",
  "environment": "production",
  "host": "192.168.1.100",
  "port": 2500,
  "timeout": 30000,
  "automationKey": "SUA_CHAVE_AUTOMACAO",
  "cnpjCpf": "SEU_CNPJ_CPF",
  "retryAttempts": 3,
  "retryDelay": 2000,
  "usbEnabled": true,
  "usbTimeout": 30000,
  "usbRetryAttempts": 3
}
```

#### Para TEF:
```json
{
  "host": "192.168.1.100",
  "port": "4096",
  "timeout": 30000,
  "automationKey": "TEF_ELGIN_KEY",
  "merchantId": "TEF_MERCHANT_ID",
  "terminalId": "TEF_TERMINAL_ID"
}
```

### 6. Passos para Resolver Problemas

#### Passo 1: Verificar Hardware
1. **Conecte o pinpad** via cabo USB
2. **Verifique se o cabo** está funcionando
3. **Teste em outro dispositivo** se possível

#### Passo 2: Verificar Software
1. **Instale o APK atualizado** (`app-debug-usb-pinpad.apk`)
2. **Acesse o painel admin**
3. **Use o widget de detecção USB**
4. **Verifique os logs** para debug

#### Passo 3: Configurar PayGO
1. **Abra o app PayGO**
2. **Configure a senha de lojista**
3. **Configure as credenciais** (merchant ID, terminal ID)
4. **Teste uma transação**

#### Passo 4: Testar Configurações
1. **Salve configurações** no painel admin
2. **Reinicie o app**
3. **Verifique se as configurações** foram mantidas
4. **Teste a detecção USB** novamente

### 7. APK Atualizado

#### Nome do APK:
- **`app-debug-usb-pinpad.apk`** (versão com melhorias USB)

#### Melhorias Incluídas:
- ✅ **Detecção USB aprimorada**
- ✅ **Sistema de configuração híbrido**
- ✅ **Logs detalhados para debug**
- ✅ **Fallback para localStorage**
- ✅ **Widget de detecção USB**

### 8. Comandos para Gerar APK

```bash
# Gerar APK com melhorias USB
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
```

### 9. Verificação Final

#### Checklist:
- [ ] **Pinpad conectado** via USB
- [ ] **APK atualizado** instalado
- [ ] **Permissões USB** concedidas
- [ ] **App PayGO** configurado
- [ ] **Senha de lojista** definida
- [ ] **Configurações salvas** e mantidas
- [ ] **Teste de transação** realizado

### 10. Suporte

#### Logs Importantes:
- **PayGOPlugin**: Logs de detecção USB
- **USB Detection**: Status de dispositivos
- **Config Storage**: Persistência de configurações

#### Contatos:
- **Desenvolvedor**: Para suporte técnico
- **PayGO**: Para credenciais e configuração
- **Fabricante do Pinpad**: Para suporte hardware

---

**Nota**: Este documento será atualizado conforme novos problemas forem identificados e resolvidos. 