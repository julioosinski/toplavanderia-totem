# Guia Completo - Tablet Android como Totem Lavanderia

## 📱 Arquivos Necessários para o Tablet Android

### 1. APK da Aplicação
O arquivo principal que você precisa transferir para o tablet é o **APK** gerado pelo Capacitor:

**Localização do APK:**
```
android/app/build/outputs/apk/release/app-release.apk
```

### 2. Arquivos de Configuração (Opcional)
- `capacitor.config.ts` - Para referência de configurações
- `DEPLOYMENT_TOTEM/config_template.json` - Template de configuração

## 🛠️ Como Gerar o APK

### Passo 1: Preparar o Ambiente
```bash
# Instalar dependências
npm install

# Gerar build da aplicação web
npm run build
```

### Passo 2: Sincronizar com Capacitor
```bash
# Sincronizar arquivos web com projeto Android
npx cap sync android
```

### Passo 3: Gerar APK
```bash
# Opção 1: Build via linha de comando
npx cap run android --prod

# Opção 2: Abrir Android Studio para build manual
npx cap open android
```

## 📲 Instalação no Tablet Android

### Pré-requisitos do Tablet:
- **Android 7.0 ou superior**
- **Mínimo 2GB RAM**
- **Mínimo 500MB espaço livre**
- **Conexão Wi-Fi estável**
- **Chrome WebView atualizado**

### Passo 1: Ativar Instalação de Fontes Desconhecidas
1. Vá em **Configurações** > **Segurança**
2. Ative **"Fontes desconhecidas"** ou **"Instalar apps desconhecidos"**
3. Se necessário, permita para o app de arquivos que você vai usar

### Passo 2: Transferir e Instalar o APK
1. **Copie o APK** para o tablet via:
   - USB (recomendado)
   - Email
   - Google Drive
   - Bluetooth

2. **Instale o APK:**
   - Abra o arquivo APK no tablet
   - Clique em **"Instalar"**
   - Aguarde a instalação completar

### Passo 3: Configurar Permissões
Após a instalação, o app solicitará permissões:
- ✅ **Internet** - Para conexão com servidor
- ✅ **Estado da Rede** - Para monitorar conectividade
- ✅ **Manter Tela Ligada** - Para modo totem

## 🔧 Configuração do Modo Totem

### Opção 1: Modo Kiosk Nativo (Recomendado)

#### Para Android 7.0+:
1. Vá em **Configurações** > **Sistema** > **Desenvolvedor**
2. Ative **"Opções de desenvolvedor"**
3. Procure por **"Modo kiosk"** ou **"Aplicativo único"**
4. Selecione o app **"toplavanderia"**

#### Para Android 8.0+:
1. **Configurações** > **Sistema** > **Avançado** > **Múltiplos usuários**
2. Crie um **usuário restrito**
3. Configure apenas o app da lavanderia

### Opção 2: App de Terceiros
Instale um destes apps:
- **"Kiosk Browser"**
- **"SureLock"**
- **"Kiosk Mode"**

Configure para:
- ✅ Abrir automaticamente o app da lavanderia
- ✅ Desativar botões de navegação
- ✅ Impedir saída do app

### Opção 3: Configuração Manual
1. **Desative botões de navegação:**
   - Configurações > Sistema > Navegação
   - Desative gestos de navegação

2. **Configure auto-start:**
   - Configurações > Apps > toplavanderia
   - Ative **"Permitir inicialização automática"**

3. **Mantenha tela ligada:**
   - Configurações > Tela
   - Configure **"Tempo limite da tela"** para **"Nunca"**

## 🌐 Configuração de Rede

### Wi-Fi:
1. Conecte o tablet à rede Wi-Fi da lavanderia
2. Configure **IP estático** (recomendado):
   - Configurações > Wi-Fi > Rede > Configurações avançadas
   - IP: `192.168.1.50` (exemplo)
   - Gateway: `192.168.1.1`
   - DNS: `8.8.8.8`

### Teste de Conectividade:
1. Abra o app da lavanderia
2. Verifique se carrega corretamente
3. Teste conexão com terminal PayGO

## 💳 Configuração PayGO

### No App da Lavanderia:
1. Acesse **Modo Administrador** (toque 5x no logo)
2. Vá em **Configurações** > **PayGO**
3. Configure:
   - **IP do Terminal:** `192.168.1.100` (exemplo)
   - **Porta:** `2500`
   - **Timeout:** `30000ms`

### Teste de Conexão:
1. Execute **"Teste de Conexão"**
2. Verifique se retorna **"Conectado"**
3. Teste uma transação de R$ 0,01

## 🔒 Segurança e Manutenção

### PIN Administrativo:
- **Padrão:** `1234`
- **Para alterar:** Modo Admin > Configurações > Segurança

### Logs e Monitoramento:
- Os logs ficam em: `/storage/emulated/0/Android/data/app.lovable.1d41a6b983a647d299a8147b204a13ef/files/`
- Monitore regularmente para erros

### Backup de Configurações:
- Faça backup das configurações PayGO
- Anote IPs e portas configuradas
- Guarde PIN administrativo em local seguro

## 🚨 Troubleshooting

### Problema: App não carrega
**Solução:**
- Verifique conexão de internet
- Limpe cache: Configurações > Apps > toplavanderia > Armazenamento > Limpar cache
- Reinicie o tablet

### Problema: PayGO não conecta
**Solução:**
- Verifique IP e porta do terminal
- Teste ping para o IP do terminal
- Verifique firewall da rede
- Reinicie o terminal PayGO

### Problema: Modo kiosk não funciona
**Solução:**
- Reinicie o tablet
- Reconfigure modo kiosk
- Use app de terceiros como alternativa

### Problema: Tela fica escura
**Solução:**
- Verifique configuração de "Manter tela ligada"
- Configure tempo limite da tela para "Nunca"
- Verifique se não há economia de bateria ativa

## 📞 Suporte Técnico

### Informações Importantes:
- **Versão do App:** 1.0.0
- **Plataforma:** Android
- **Requisitos mínimos:** Android 7.0+
- **Conexão necessária:** Wi-Fi estável

### Contatos de Emergência:
- **Suporte Técnico:** [SEU_CONTATO]
- **PayGO:** [CONTATO_PAYGO]
- **Emergência 24h:** [TELEFONE_EMERGENCIA]

## ✅ Checklist Final

- [ ] APK instalado corretamente
- [ ] Permissões concedidas
- [ ] Modo kiosk ativado
- [ ] Wi-Fi configurado
- [ ] PayGO conectado
- [ ] Teste de transação realizado
- [ ] PIN administrativo definido
- [ ] Backup de configurações feito
- [ ] Treinamento básico realizado

---

**Data da Instalação:** ___/___/_____
**Responsável:** _________________
**Tablet:** _________________
**Local:** _________________ 