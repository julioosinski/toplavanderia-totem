import React, { useState, useEffect } from 'react';
import { usePayGOIntegration } from '../../hooks/usePayGOIntegration';

interface PayGOPaymentProps {
  amount: number;
  onSuccess?: (transactionId: string) => void;
  onError?: (error: string) => void;
  onCancel?: () => void;
  showDiagnostics?: boolean;
}

export const PayGOPayment: React.FC<PayGOPaymentProps> = ({
  amount,
  onSuccess,
  onError,
  onCancel,
  showDiagnostics = false
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [diagnosticMode, setDiagnosticMode] = useState(showDiagnostics);
  const [logs, setLogs] = useState<string[]>([]);

  const {
    status,
    loading,
    error,
    initializePayGO,
    processPayment,
    checkPayGOStatus,
    checkUSBDevices,
    requestUSBPermission
  } = usePayGOIntegration();

  // Adicionar logs
  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, `[${timestamp}] ${message}`]);
  };

  // Inicializar PayGO
  const handleInitialize = async () => {
    try {
      addLog('Inicializando PayGO...');
      await initializePayGO();
      addLog('PayGO inicializado com sucesso');
    } catch (err: any) {
      addLog(`Erro ao inicializar: ${err.message}`);
      onError?.(err.message);
    }
  };

  // Verificar status
  const handleCheckStatus = async () => {
    try {
      addLog('Verificando status PayGO...');
      await checkPayGOStatus();
      addLog('Status verificado');
    } catch (err: any) {
      addLog(`Erro ao verificar status: ${err.message}`);
    }
  };

  // Verificar dispositivos USB
  const handleCheckUSB = async () => {
    try {
      addLog('Verificando dispositivos USB...');
      await checkUSBDevices();
      addLog('Dispositivos USB verificados');
    } catch (err: any) {
      addLog(`Erro ao verificar USB: ${err.message}`);
    }
  };

  // Solicitar permissão USB
  const handleRequestUSBPermission = async () => {
    try {
      addLog('Solicitando permissão USB...');
      await requestUSBPermission();
      addLog('Permissão USB solicitada');
    } catch (err: any) {
      addLog(`Erro ao solicitar permissão: ${err.message}`);
    }
  };

  // Processar pagamento
  const handlePayment = async () => {
    if (amount <= 0) {
      const errorMsg = 'Valor inválido para pagamento';
      addLog(errorMsg);
      onError?.(errorMsg);
      return;
    }

    setIsProcessing(true);
    addLog(`Processando pagamento de R$ ${amount.toFixed(2)}...`);

    try {
      const result = await processPayment(amount, `Pagamento Top Lavanderia - R$ ${amount.toFixed(2)}`);

      addLog('Pagamento processado com sucesso');
      addLog(`Transaction ID: ${result.transactionId}`);
      onSuccess?.(result.transactionId);
    } catch (err: any) {
      const errorMsg = err.message || 'Erro ao processar pagamento';
      addLog(`Erro no pagamento: ${errorMsg}`);
      onError?.(errorMsg);
    } finally {
      setIsProcessing(false);
    }
  };

  // Limpar logs
  const clearLogs = () => {
    setLogs([]);
  };

  // Auto-inicializar quando componente montar
  useEffect(() => {
    handleInitialize();
  }, []);

  return (
    <div className="paygo-payment-container">
      <div className="payment-header">
        <h3>💳 Pagamento PayGO</h3>
        <div className="status-indicators">
          <span className={`status ${status.installed ? 'success' : 'error'}`}>
            {status.installed ? '✅' : '❌'} App
          </span>
          <span className={`status ${status.usbConnected ? 'success' : 'error'}`}>
            {status.usbConnected ? '✅' : '❌'} USB
          </span>
          <span className={`status ${status.initialized ? 'success' : 'error'}`}>
            {status.initialized ? '✅' : '❌'} Inicializado
          </span>
        </div>
      </div>

      <div className="payment-info">
        <div className="amount-display">
          <span className="currency">R$</span>
          <span className="amount">{amount.toFixed(2)}</span>
        </div>
        
        <div className="terminal-info">
          <p><strong>Terminal:</strong> {status.usbConnected ? 'Conectado' : 'Desconectado'}</p>
          <p><strong>Versão:</strong> {status.version}</p>
          <p><strong>Dispositivos USB:</strong> {Object.keys(status.usbDevices).length}</p>
        </div>
      </div>

      <div className="payment-actions">
        <button
          className="btn btn-primary"
          onClick={handlePayment}
          disabled={isProcessing || !status.initialized}
        >
          {isProcessing ? '🔄 Processando...' : '💳 Processar Pagamento'}
        </button>

        <button
          className="btn btn-secondary"
          onClick={onCancel}
          disabled={isProcessing}
        >
          ❌ Cancelar
        </button>
      </div>

      {diagnosticMode && (
        <div className="diagnostic-panel">
          <h4>🔧 Painel de Diagnóstico</h4>
          
          <div className="diagnostic-actions">
            <button className="btn btn-sm" onClick={handleCheckStatus}>
              🔍 Verificar Status
            </button>
            <button className="btn btn-sm" onClick={handleCheckUSB}>
              🔌 Verificar USB
            </button>
            <button className="btn btn-sm" onClick={handleRequestUSBPermission}>
              🔐 Solicitar Permissão
            </button>
            <button className="btn btn-sm" onClick={clearLogs}>
              🗑️ Limpar Logs
            </button>
          </div>

          <div className="logs-container">
            <h5>📝 Logs de Sistema:</h5>
            <div className="logs">
              {logs.map((log, index) => (
                <div key={index} className="log-entry">
                  {log}
                </div>
              ))}
            </div>
          </div>

          <div className="status-details">
            <h5>📋 Detalhes do Status:</h5>
            <pre>{JSON.stringify(status, null, 2)}</pre>
          </div>
        </div>
      )}

      {error && (
        <div className="error-message">
          <h4>❌ Erro Detectado:</h4>
          <p>{error}</p>
        </div>
      )}

      <style>{`
        .paygo-payment-container {
          max-width: 500px;
          margin: 0 auto;
          padding: 20px;
          border: 1px solid #ddd;
          border-radius: 8px;
          background: white;
        }

        .payment-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .status-indicators {
          display: flex;
          gap: 10px;
        }

        .status {
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
        }

        .status.success {
          background: #d4edda;
          color: #155724;
        }

        .status.error {
          background: #f8d7da;
          color: #721c24;
        }

        .payment-info {
          margin-bottom: 20px;
        }

        .amount-display {
          text-align: center;
          margin-bottom: 15px;
        }

        .currency {
          font-size: 18px;
          color: #666;
        }

        .amount {
          font-size: 32px;
          font-weight: bold;
          color: #333;
          margin-left: 5px;
        }

        .terminal-info {
          background: #f8f9fa;
          padding: 10px;
          border-radius: 4px;
        }

        .terminal-info p {
          margin: 5px 0;
          font-size: 14px;
        }

        .payment-actions {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }

        .btn {
          padding: 12px 20px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 16px;
          transition: all 0.3s;
        }

        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .btn-primary {
          background: #007bff;
          color: white;
          flex: 1;
        }

        .btn-primary:hover:not(:disabled) {
          background: #0056b3;
        }

        .btn-secondary {
          background: #6c757d;
          color: white;
        }

        .btn-secondary:hover:not(:disabled) {
          background: #545b62;
        }

        .btn-sm {
          padding: 8px 12px;
          font-size: 14px;
        }

        .diagnostic-panel {
          border-top: 1px solid #ddd;
          padding-top: 20px;
          margin-top: 20px;
        }

        .diagnostic-actions {
          display: flex;
          gap: 8px;
          margin-bottom: 15px;
          flex-wrap: wrap;
        }

        .logs-container {
          margin-bottom: 15px;
        }

        .logs {
          max-height: 200px;
          overflow-y: auto;
          background: #f8f9fa;
          border: 1px solid #ddd;
          border-radius: 4px;
          padding: 10px;
        }

        .log-entry {
          font-family: monospace;
          font-size: 12px;
          margin-bottom: 5px;
          color: #333;
        }

        .status-details {
          background: #f8f9fa;
          border: 1px solid #ddd;
          border-radius: 4px;
          padding: 10px;
        }

        .status-details pre {
          font-size: 12px;
          margin: 0;
          white-space: pre-wrap;
        }

        .error-message {
          background: #f8d7da;
          border: 1px solid #f5c6cb;
          border-radius: 4px;
          padding: 15px;
          margin-top: 20px;
        }

        .error-message h4 {
          color: #721c24;
          margin: 0 0 10px 0;
        }

        .error-message p {
          color: #721c24;
          margin: 0;
        }
      `}</style>
    </div>
  );
}; 