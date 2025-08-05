import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { usePayGOIntegration } from '../../hooks/usePayGOIntegration';
import { USBDevice } from '../../hooks/usePayGOIntegration';
import { 
  Usb, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  RefreshCw,
  Shield,
  Settings
} from 'lucide-react';

interface USBDetectionWidgetProps {
  className?: string;
}

export const USBDetectionWidget: React.FC<USBDetectionWidgetProps> = ({ className }) => {
  const [devices, setDevices] = useState<{ [key: string]: USBDevice }>({});
  const [connected, setConnected] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const payGO = usePayGOIntegration();

  // Verificar dispositivos USB
  const scanUSBDevices = async () => {
    try {
      setScanning(true);
      setError(null);

      const result = await payGO.checkUSBDevices();
      setDevices(result.devices);
      setConnected(result.connected);

      console.log('Dispositivos USB encontrados:', result.devices);
    } catch (err: any) {
      setError(err.message || 'Erro ao verificar dispositivos USB');
      console.error('Erro ao verificar dispositivos USB:', err);
    } finally {
      setScanning(false);
    }
  };

  // Solicitar permissão USB
  const requestPermission = async () => {
    try {
      setError(null);
      await payGO.requestUSBPermission();
      
      // Re-verificar dispositivos após permissão
      setTimeout(() => {
        scanUSBDevices();
      }, 1000);
    } catch (err: any) {
      setError(err.message || 'Erro ao solicitar permissão USB');
      console.error('Erro ao solicitar permissão USB:', err);
    }
  };

  // Verificar se há pinpad conectado
  const hasPinpad = (): boolean => {
    return Object.values(devices).some(device => device.isPinpad);
  };

  // Obter pinpad conectado
  const getPinpadDevice = (): USBDevice | null => {
    return Object.values(devices).find(device => device.isPinpad) || null;
  };

  // Verificar se pinpad tem permissão
  const pinpadHasPermission = (): boolean => {
    const pinpad = getPinpadDevice();
    return pinpad ? pinpad.hasPermission : false;
  };

  // Formatar Vendor ID para hexadecimal
  const formatVendorId = (vendorId: number): string => {
    return `0x${vendorId.toString(16).toUpperCase().padStart(4, '0')}`;
  };

  // Formatar Product ID para hexadecimal
  const formatProductId = (productId: number): string => {
    return `0x${productId.toString(16).toUpperCase().padStart(4, '0')}`;
  };

  // Carregar dispositivos na inicialização
  useEffect(() => {
    scanUSBDevices();
  }, []);

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Usb className="h-5 w-5" />
          Detecção USB
          {scanning && <RefreshCw className="h-4 w-4 animate-spin" />}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Status Geral */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant={connected ? "default" : "secondary"}>
              {connected ? "Conectado" : "Desconectado"}
            </Badge>
            {hasPinpad() && (
              <Badge variant="outline" className="flex items-center gap-1">
                <Shield className="h-3 w-3" />
                Pinpad Detectado
              </Badge>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={scanUSBDevices}
            disabled={scanning}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Verificar
          </Button>
        </div>

        {/* Erro */}
        {error && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Lista de Dispositivos */}
        {Object.keys(devices).length > 0 ? (
          <div className="space-y-3">
            <h4 className="font-medium text-sm text-muted-foreground">
              Dispositivos USB ({Object.keys(devices).length})
            </h4>
            {Object.entries(devices).map(([name, device]) => (
              <div
                key={name}
                className="p-3 border rounded-lg space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Usb className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium text-sm">
                      {device.name}
                    </span>
                    {device.isPinpad && (
                      <Badge variant="outline" size="sm">
                        Pinpad
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    {device.hasPermission ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-500" />
                    )}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                  <div>
                    <span className="font-medium">Vendor ID:</span> {formatVendorId(device.vendorId)}
                  </div>
                  <div>
                    <span className="font-medium">Product ID:</span> {formatProductId(device.productId)}
                  </div>
                </div>

                {device.isPinpad && !device.hasPermission && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={requestPermission}
                    className="w-full"
                  >
                    <Shield className="h-3 w-3 mr-2" />
                    Solicitar Permissão
                  </Button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <Usb className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-sm">Nenhum dispositivo USB detectado</p>
            <p className="text-xs mt-1">
              Conecte um pinpad via cabo USB e clique em "Verificar"
            </p>
          </div>
        )}

        {/* Informações do Pinpad */}
        {hasPinpad() && (
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <h4 className="font-medium text-sm mb-2">Status do Pinpad</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Dispositivo:</span>
                <span className="font-medium">{getPinpadDevice()?.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Permissão:</span>
                <span className={pinpadHasPermission() ? "text-green-600" : "text-red-600"}>
                  {pinpadHasPermission() ? "Concedida" : "Negada"}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Status:</span>
                <span className={pinpadHasPermission() ? "text-green-600" : "text-orange-600"}>
                  {pinpadHasPermission() ? "Pronto" : "Aguardando Permissão"}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Ações */}
        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => payGO.openPayGOSettings()}
            className="flex-1"
          >
            <Settings className="h-4 w-4 mr-2" />
            Configurar PayGO
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}; 