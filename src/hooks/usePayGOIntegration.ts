import { useState, useEffect } from 'react';
import { registerPlugin } from '@capacitor/core';

// Declaração de tipos para o Capacitor
declare global {
  interface Window {
    Capacitor?: any;
  }
}

// Interface para o plugin PayGO
interface PayGOPlugin {
  initializePayGO(): Promise<any>;
  processPayment(params: { amount: number; description: string }): Promise<any>;
  checkPayGOStatus(): Promise<any>;
  checkUSBDevices(): Promise<any>;
  requestUSBPermission(): Promise<void>;
  openPayGOSettings(): Promise<void>;
  // Stone Pinpad methods
  configureStonePinpad(): Promise<any>;
  setStonePassword(params: { password: string }): Promise<any>;
  getStonePassword(): Promise<any>;
  bypassStonePassword(): Promise<any>;
}

// Registrar o plugin PayGO
const PayGO = registerPlugin<PayGOPlugin>('PayGO');

// Interfaces para USB
export interface USBDevice {
  name: string;
  vendorId: number;
  productId: number;
  isPinpad: boolean;
  hasPermission: boolean;
}

export interface USBDevicesInfo {
  [key: string]: USBDevice;
}

// Interface expandida para PayGOStatus
export interface PayGOStatus {
  installed: boolean;
  version: string;
  package: string;
  online: boolean;
  initialized: boolean;
  lastCheck: Date;
  consecutiveFailures: number;
  usbDevices?: USBDevicesInfo;
  usbConnected?: boolean;
}

// Interface unificada para PayGOConfig
export interface PayGOConfig {
  merchantId: string;
  terminalId: string;
  environment: 'development' | 'production';
  host?: string;
  port?: number;
  timeout?: number;
  automationKey?: string;
  cnpjCpf?: string;
  retryAttempts?: number;
  retryDelay?: number;
  usbEnabled?: boolean;
  usbTimeout?: number;
  usbRetryAttempts?: number;
}

// Configurações padrão
const DEFAULT_CONFIG: PayGOConfig = {
  merchantId: 'DEV_MERCHANT_ID',
  terminalId: 'DEV_TERMINAL_ID',
  environment: 'development',
  host: '127.0.0.1',
  port: 8080,
  timeout: 30000,
  automationKey: 'default-key',
  cnpjCpf: '',
  retryAttempts: 3,
  retryDelay: 1000,
  usbEnabled: true,
  usbTimeout: 30000,
  usbRetryAttempts: 3
};

export const usePayGOIntegration = (config: PayGOConfig = DEFAULT_CONFIG) => {
  const [status, setStatus] = useState<PayGOStatus>({
    installed: false,
    version: 'N/A',
    package: 'br.com.setis.paygo',
    online: false,
    initialized: false,
    lastCheck: new Date(),
    consecutiveFailures: 0,
    usbDevices: {},
    usbConnected: false
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Verificar se estamos no ambiente web
  const isWeb = typeof window !== 'undefined' && !window.Capacitor;

  // Inicializar PayGO
  const initializePayGO = async (): Promise<PayGOStatus> => {
    try {
      setLoading(true);
      setError(null);

      if (isWeb) {
        // Simulação para web
        const mockStatus: PayGOStatus = {
          installed: true,
          version: 'v4.1.50.5',
          package: 'br.com.setis.paygo',
          online: true,
          initialized: true,
          lastCheck: new Date(),
          consecutiveFailures: 0,
          usbDevices: {
            'mock-usb-device': {
              name: 'Mock USB Pinpad',
              vendorId: 0x0483,
              productId: 0x5740,
              isPinpad: true,
              hasPermission: true
            }
          },
          usbConnected: true
        };
        setStatus(mockStatus);
        return mockStatus;
      }

      // Chamada nativa
      const result = await PayGO.initializePayGO();
      
      const newStatus: PayGOStatus = {
        installed: result.installed || false,
        version: result.version || 'N/A',
        package: result.package || 'br.com.setis.paygo',
        online: result.online || false,
        initialized: result.success || false,
        lastCheck: new Date(),
        consecutiveFailures: 0,
        usbDevices: result.usbDevices || {},
        usbConnected: result.usbConnected || false
      };

      setStatus(newStatus);
      return newStatus;

    } catch (err: any) {
      const errorMessage = err.message || 'Erro ao inicializar PayGO';
      setError(errorMessage);
      setStatus(prev => ({
        ...prev,
        consecutiveFailures: prev.consecutiveFailures + 1
      }));
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Processar pagamento
  const processPayment = async (amount: number, description: string = 'Pagamento'): Promise<any> => {
    try {
      setLoading(true);
      setError(null);

      if (amount <= 0) {
        throw new Error('Valor inválido para pagamento');
      }

      if (isWeb) {
        // Simulação para web
        await new Promise(resolve => setTimeout(resolve, 2000));
        return {
          success: true,
          message: 'Pagamento simulado com sucesso',
          amount,
          description,
          method: 'WEB_SIMULATION',
          transactionId: `WEB_${Date.now()}`
        };
      }

      // Chamada nativa
      const result = await PayGO.processPayment({
        amount,
        description
      });

      return result;

    } catch (err: any) {
      const errorMessage = err.message || 'Erro ao processar pagamento';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Verificar status
  const checkPayGOStatus = async (): Promise<PayGOStatus> => {
    try {
      setLoading(true);
      setError(null);

      if (isWeb) {
        // Simulação para web
        const mockStatus: PayGOStatus = {
          installed: true,
          version: 'v4.1.50.5',
          package: 'br.com.setis.paygo',
          online: true,
          initialized: true,
          lastCheck: new Date(),
          consecutiveFailures: 0,
          usbDevices: {
            'mock-usb-device': {
              name: 'Mock USB Pinpad',
              vendorId: 0x0483,
              productId: 0x5740,
              isPinpad: true,
              hasPermission: true
            }
          },
          usbConnected: true
        };
        setStatus(mockStatus);
        return mockStatus;
      }

      // Chamada nativa
      const result = await PayGO.checkPayGOStatus();
      
      const newStatus: PayGOStatus = {
        installed: result.installed || false,
        version: result.version || 'N/A',
        package: result.package || 'br.com.setis.paygo',
        online: result.online || false,
        initialized: result.initialized || false,
        lastCheck: new Date(),
        consecutiveFailures: 0,
        usbDevices: result.usbDevices || {},
        usbConnected: result.usbConnected || false
      };

      setStatus(newStatus);
      return newStatus;

    } catch (err: any) {
      const errorMessage = err.message || 'Erro ao verificar status PayGO';
      setError(errorMessage);
      setStatus(prev => ({
        ...prev,
        consecutiveFailures: prev.consecutiveFailures + 1
      }));
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Verificar dispositivos USB
  const checkUSBDevices = async (): Promise<{ devices: USBDevicesInfo; connected: boolean }> => {
    try {
      setLoading(true);
      setError(null);

      if (isWeb) {
        // Simulação para web
        return {
          devices: {
            'mock-usb-device': {
              name: 'Mock USB Pinpad',
              vendorId: 0x0483,
              productId: 0x5740,
              isPinpad: true,
              hasPermission: true
            }
          },
          connected: true
        };
      }

      // Chamada nativa
      const result = await PayGO.checkUSBDevices();
      return {
        devices: result.devices || {},
        connected: result.connected || false
      };

    } catch (err: any) {
      const errorMessage = err.message || 'Erro ao verificar dispositivos USB';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Solicitar permissão USB
  const requestUSBPermission = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      if (isWeb) {
        // Simulação para web
        await new Promise(resolve => setTimeout(resolve, 1000));
        return;
      }

      // Chamada nativa
      await PayGO.requestUSBPermission();

    } catch (err: any) {
      const errorMessage = err.message || 'Erro ao solicitar permissão USB';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Abrir configurações PayGO
  const openPayGOSettings = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      if (isWeb) {
        // Simulação para web
        console.log('Abrindo configurações PayGO (simulação)');
        return;
      }

      // Chamada nativa
      await PayGO.openPayGOSettings();

    } catch (err: any) {
      const errorMessage = err.message || 'Erro ao abrir configurações PayGO';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Verificar se há pinpad USB conectado
  const hasUSBDevice = (): boolean => {
    if (!status.usbDevices) return false;
    
    return Object.values(status.usbDevices).some(device => 
      device.isPinpad && device.hasPermission
    );
  };

  // Obter informações do dispositivo USB
  const getUSBDeviceInfo = (): USBDevice | null => {
    if (!status.usbDevices) return null;
    
    const devices = Object.values(status.usbDevices);
    const pinpad = devices.find(device => device.isPinpad);
    return pinpad || null;
  };

  // ===== MÉTODOS PARA STONE PINPADS =====

  // Configurar pinpad Stone
  const configureStonePinpad = async (): Promise<any> => {
    try {
      setLoading(true);
      setError(null);

      if (isWeb) {
        // Simulação para web
        return {
          success: true,
          message: 'Pinpad Stone configurado (simulação)',
          deviceName: 'Mock Stone PPC930',
          vendorId: 0x0483,
          productId: 0x5740
        };
      }

      // Chamada nativa
      const result = await PayGO.configureStonePinpad();
      return result;

    } catch (err: any) {
      const errorMessage = err.message || 'Erro ao configurar pinpad Stone';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Configurar senha de lojista Stone
  const setStonePassword = async (password: string = '123456'): Promise<any> => {
    try {
      setLoading(true);
      setError(null);

      if (isWeb) {
        // Simulação para web
        return {
          success: true,
          message: 'Senha de lojista configurada (simulação)',
          password: password
        };
      }

      // Chamada nativa
      const result = await PayGO.setStonePassword({ password });
      return result;

    } catch (err: any) {
      const errorMessage = err.message || 'Erro ao configurar senha Stone';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Obter senha de lojista Stone
  const getStonePassword = async (): Promise<string> => {
    try {
      setLoading(true);
      setError(null);

      if (isWeb) {
        // Simulação para web
        return '123456';
      }

      // Chamada nativa
      const result = await PayGO.getStonePassword();
      return result.password || '123456';

    } catch (err: any) {
      const errorMessage = err.message || 'Erro ao obter senha Stone';
      setError(errorMessage);
      return '123456'; // Senha padrão em caso de erro
    } finally {
      setLoading(false);
    }
  };

  // Contornar senha de lojista Stone
  const bypassStonePassword = async (): Promise<any> => {
    try {
      setLoading(true);
      setError(null);

      if (isWeb) {
        // Simulação para web
        return {
          success: true,
          message: 'Tentativa de bypass de senha iniciada (simulação)'
        };
      }

      // Chamada nativa
      const result = await PayGO.bypassStonePassword();
      return result;

    } catch (err: any) {
      const errorMessage = err.message || 'Erro ao contornar senha Stone';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Verificar se é um pinpad Stone
  const isStonePinpad = (): boolean => {
    const device = getUSBDeviceInfo();
    if (!device) return false;
    
    // IDs específicos de pinpads Stone
    const stoneIds = [
      { vendorId: 0x0483, productId: 0x5740 }, // Stone PPC930 (STM32)
      { vendorId: 0x0403, productId: 0x6001 }, // Stone PPC930 (FTDI)
      { vendorId: 0x10C4, productId: 0xEA60 }, // Stone PPC930 (CP210x)
      { vendorId: 0x067B, productId: 0x2303 }, // Stone (Prolific)
      { vendorId: 0x1A86, productId: 0x7523 }  // Stone (CH340)
    ];
    
    return stoneIds.some(id => 
      id.vendorId === device.vendorId && id.productId === device.productId
    );
  };

  // Monitoramento automático
  useEffect(() => {
    if (config.usbEnabled) {
      const interval = setInterval(() => {
        checkPayGOStatus().catch(console.error);
      }, 30000); // Verificar a cada 30 segundos

      return () => clearInterval(interval);
    }
  }, [config.usbEnabled]);

  return {
    // Estados
    loading,
    error,
    status,
    config,
    
    // Métodos básicos
    initializePayGO,
    processPayment,
    checkPayGOStatus,
    checkUSBDevices,
    requestUSBPermission,
    openPayGOSettings,
    
    // Métodos USB
    hasUSBDevice,
    getUSBDeviceInfo,
    
    // Métodos Stone Pinpad
    configureStonePinpad,
    setStonePassword,
    getStonePassword,
    bypassStonePassword,
    isStonePinpad
  };
};