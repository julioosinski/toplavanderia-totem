export const PAYGO_CONFIG = {
  development: {
    merchantId: 'DEV_MERCHANT_ID',
    terminalId: 'DEV_TERMINAL_ID',
    apiUrl: 'https://dev-api.paygo.com',
    timeout: 30000,
    package: 'br.com.setis.paygo',
    version: 'v4.1.50.5'
  },
  production: {
    merchantId: 'PROD_MERCHANT_ID',
    terminalId: 'PROD_TERMINAL_ID',
    apiUrl: 'https://api.paygo.com',
    timeout: 30000,
    package: 'br.com.setis.paygo',
    version: 'v4.1.50.5'
  }
};

export const getPayGOConfig = (environment: 'development' | 'production') => {
  return PAYGO_CONFIG[environment];
};

// Configurações específicas do terminal
export const TERMINAL_CONFIG = {
  model: 'PAYGO_TERMINAL_MODEL',
  serialNumber: 'TERMINAL_SERIAL',
  firmwareVersion: 'v4.1.50.5',
  communicationType: 'BLUETOOTH', // ou 'USB'
  timeout: 30000,
  retryAttempts: 3,
  retryDelay: 1000
};

// Dados da empresa para automação
export const COMPANY_DATA = {
  application: 'Top Lavanderia',
  applicationVersion: '1.0.0',
  establishment: 'Lavanderia',
  cnpj: '12345678901234',
  ie: '123456789',
  user: 'ADMIN',
  acVersion: 'v4.1.50.5'
};

// Tratamento de erros
export const handlePayGOError = (error: any) => {
  switch (error.code) {
    case 'CONNECTION_ERROR':
      return 'Erro de conexão com o terminal';
    case 'TIMEOUT_ERROR':
      return 'Timeout na operação';
    case 'CANCELLED_ERROR':
      return 'Operação cancelada pelo usuário';
    case 'NOT_INSTALLED':
      return 'PayGO não está instalado no dispositivo';
    case 'PERMISSION_DENIED':
      return 'Permissão negada para acessar o PayGO';
    default:
      return 'Erro desconhecido: ' + error.message;
  }
};

// Logs e debug
export const enableDebugLogs = () => {
  console.log('PayGO Debug Mode: ON');
  console.log('Configuração:', PAYGO_CONFIG);
  console.log('Terminal:', TERMINAL_CONFIG);
  console.log('Empresa:', COMPANY_DATA);
}; 