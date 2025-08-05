// Configurações do TEF Elgin
export const TEF_CONFIG = {
  development: {
    host: '192.168.1.100', // IP padrão do TEF Elgin
    port: 4096, // Porta padrão do TEF Elgin
    timeout: 30000, // 30 segundos
    retryAttempts: 3, // 3 tentativas
    retryDelay: 2000, // 2 segundos entre tentativas
    automationKey: 'TEF_ELGIN_KEY',
    merchantId: 'TEF_MERCHANT_ID',
    terminalId: 'TEF_TERMINAL_ID'
  },
  production: {
    host: '192.168.1.100', // IP do TEF em produção
    port: 4096, // Porta do TEF em produção
    timeout: 30000, // 30 segundos
    retryAttempts: 3, // 3 tentativas
    retryDelay: 2000, // 2 segundos entre tentativas
    automationKey: 'TEF_ELGIN_KEY_PROD',
    merchantId: 'TEF_MERCHANT_ID_PROD',
    terminalId: 'TEF_TERMINAL_ID_PROD'
  }
};

export const getTEFConfig = (environment: 'development' | 'production') => {
  return TEF_CONFIG[environment];
};

// Configurações específicas do terminal TEF
export const TEF_TERMINAL_CONFIG = {
  model: 'TEF_ELGIN_TERMINAL',
  serialNumber: 'TEF_SERIAL',
  firmwareVersion: 'v1.0.0',
  communicationType: 'TCP', // TCP/IP
  timeout: 30000,
  retryAttempts: 3,
  retryDelay: 2000,
  connectionTimeout: 10000, // 10 segundos para conectar
  readTimeout: 15000, // 15 segundos para ler resposta
  writeTimeout: 10000 // 10 segundos para escrever
};

// Dados da empresa para TEF
export const TEF_COMPANY_DATA = {
  application: 'Top Lavanderia',
  applicationVersion: '1.0.0',
  establishment: 'Lavanderia',
  cnpj: '12345678901234',
  ie: '123456789',
  user: 'ADMIN',
  acVersion: 'v1.0.0'
};

// Tratamento de erros TEF
export const handleTEFError = (error: any) => {
  switch (error.code) {
    case 'CONNECTION_ERROR':
      return 'Erro de conexão com o terminal TEF';
    case 'TIMEOUT_ERROR':
      return 'Timeout na operação TEF';
    case 'CANCELLED_ERROR':
      return 'Operação cancelada pelo usuário';
    case 'NOT_CONNECTED':
      return 'TEF não está conectado';
    case 'PERMISSION_DENIED':
      return 'Permissão negada para acessar o TEF';
    case 'INVALID_AMOUNT':
      return 'Valor inválido para transação';
    case 'CARD_DECLINED':
      return 'Cartão recusado';
    case 'INSUFFICIENT_FUNDS':
      return 'Saldo insuficiente';
    default:
      return 'Erro desconhecido: ' + error.message;
  }
};

// Logs e debug TEF
export const enableTEFDebugLogs = () => {
  console.log('TEF Debug Mode: ON');
  console.log('Configuração:', TEF_CONFIG);
  console.log('Terminal:', TEF_TERMINAL_CONFIG);
  console.log('Empresa:', TEF_COMPANY_DATA);
};

// Validação de configuração TEF
export const validateTEFConfig = (config: any): string[] => {
  const errors: string[] = [];
  
  if (!config.host?.trim()) {
    errors.push('Host TEF é obrigatório');
  }
  
  if (!config.port || config.port < 1 || config.port > 65535) {
    errors.push('Porta TEF deve estar entre 1 e 65535');
  }
  
  if (!config.timeout || config.timeout < 1000) {
    errors.push('Timeout TEF deve ser pelo menos 1000ms');
  }
  
  if (!config.retryAttempts || config.retryAttempts < 1) {
    errors.push('Tentativas de retry deve ser pelo menos 1');
  }
  
  if (!config.retryDelay || config.retryDelay < 100) {
    errors.push('Delay entre tentativas deve ser pelo menos 100ms');
  }
  
  return errors;
}; 