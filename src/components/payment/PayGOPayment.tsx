import React, { useState } from 'react';
import { usePayGOIntegration } from '../../hooks/usePayGOIntegration';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { Loader2, CreditCard, Settings, CheckCircle, XCircle } from 'lucide-react';

interface PayGOPaymentProps {
  amount: number;
  onSuccess: (transactionId: string) => void;
  onError: (error: string) => void;
  onCancel?: () => void;
}

export const PayGOPayment: React.FC<PayGOPaymentProps> = ({
  amount,
  onSuccess,
  onError,
  onCancel
}) => {
  const [status, setStatus] = useState<string>('');
  const [showSettings, setShowSettings] = useState(false);

  const payGOConfig = {
    merchantId: 'SEU_MERCHANT_ID',
    terminalId: 'SEU_TERMINAL_ID',
    environment: 'development' as const
  };

  const { 
    isInitialized, 
    isProcessing, 
    status: payGOStatus, 
    processPayment,
    openPayGOSettings 
  } = usePayGOIntegration(payGOConfig);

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

  const handleOpenSettings = async () => {
    const success = await openPayGOSettings();
    if (!success) {
      setStatus('Erro ao abrir configurações PayGO');
    }
  };

  if (!isInitialized) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Loader2 className="h-5 w-5 animate-spin" />
            Inicializando PayGO...
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Configurando terminal de pagamento...
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Pagamento PayGO
        </CardTitle>
        <CardDescription>
          Processe pagamentos com cartão de crédito/débito
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Status do PayGO */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Status do Terminal:</span>
          <Badge variant={payGOStatus?.installed ? "default" : "destructive"}>
            {payGOStatus?.installed ? "Conectado" : "Não Instalado"}
          </Badge>
        </div>

        {payGOStatus?.version && (
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Versão:</span>
            <span className="text-sm text-muted-foreground">{payGOStatus.version}</span>
          </div>
        )}

        {/* Valor do pagamento */}
        <div className="text-center py-4">
          <div className="text-2xl font-bold text-primary">
            R$ {amount.toFixed(2)}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Valor a ser pago
          </p>
        </div>

        {/* Status da operação */}
        {status && (
          <Alert>
            <AlertDescription className="flex items-center gap-2">
              {status.includes('aprovado') ? (
                <CheckCircle className="h-4 w-4 text-green-500" />
              ) : status.includes('Erro') ? (
                <XCircle className="h-4 w-4 text-red-500" />
              ) : (
                <Loader2 className="h-4 w-4 animate-spin" />
              )}
              {status}
            </AlertDescription>
          </Alert>
        )}

        {/* Botões de ação */}
        <div className="flex gap-2">
          <Button 
            onClick={handlePayment}
            disabled={isProcessing || !payGOStatus?.installed}
            className="flex-1"
          >
            {isProcessing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processando...
              </>
            ) : (
              <>
                <CreditCard className="mr-2 h-4 w-4" />
                Pagar com PayGO
              </>
            )}
          </Button>

          <Button
            variant="outline"
            onClick={handleOpenSettings}
            disabled={isProcessing}
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div>

        {/* Botão cancelar */}
        {onCancel && (
          <Button 
            variant="ghost" 
            onClick={onCancel}
            disabled={isProcessing}
            className="w-full"
          >
            Cancelar
          </Button>
        )}

        {/* Aviso se PayGO não está instalado */}
        {!payGOStatus?.installed && (
          <Alert variant="destructive">
            <AlertDescription>
              PayGO não está instalado no dispositivo. 
              Instale o aplicativo PayGO para processar pagamentos.
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}; 