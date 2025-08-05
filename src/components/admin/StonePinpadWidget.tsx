import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { usePayGOIntegration } from '@/hooks/usePayGOIntegration';
import { USBDevice } from '@/hooks/usePayGOIntegration';
import { 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Settings, 
  Key, 
  Shield, 
  Usb,
  Bluetooth
} from 'lucide-react';

export const StonePinpadWidget: React.FC = () => {
  const { toast } = useToast();
  const {
    loading,
    error,
    status,
    configureStonePinpad,
    setStonePassword,
    getStonePassword,
    bypassStonePassword,
    isStonePinpad,
    checkUSBDevices,
    getUSBDeviceInfo
  } = usePayGOIntegration();

  const [stonePassword, setStonePasswordState] = useState<string>('123456');
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [deviceInfo, setDeviceInfo] = useState<USBDevice | null>(null);
  const [isStoneDetected, setIsStoneDetected] = useState(false);

  useEffect(() => {
    loadStonePassword();
    checkDeviceStatus();
  }, []);

  const loadStonePassword = async () => {
    try {
      const password = await getStonePassword();
      setStonePasswordState(password);
    } catch (error) {
      console.error('Erro ao carregar senha Stone:', error);
    }
  };

  const checkDeviceStatus = async () => {
    try {
      await checkUSBDevices();
      const device = getUSBDeviceInfo();
      setDeviceInfo(device);
      setIsStoneDetected(isStonePinpad());
    } catch (error) {
      console.error('Erro ao verificar dispositivos:', error);
    }
  };

  const handleConfigureStone = async () => {
    try {
      const result = await configureStonePinpad();
      toast({
        title: "Pinpad Stone Configurado",
        description: result.message || "Configuração realizada com sucesso",
      });
      await checkDeviceStatus();
    } catch (error: any) {
      toast({
        title: "Erro na Configuração",
        description: error.message || "Falha ao configurar pinpad Stone",
        variant: "destructive"
      });
    }
  };

  const handleSetPassword = async () => {
    try {
      const result = await setStonePassword(stonePassword);
      toast({
        title: "Senha Configurada",
        description: result.message || "Senha de lojista configurada com sucesso",
      });
      setShowPasswordInput(false);
    } catch (error: any) {
      toast({
        title: "Erro ao Configurar Senha",
        description: error.message || "Falha ao configurar senha",
        variant: "destructive"
      });
    }
  };

  const handleBypassPassword = async () => {
    try {
      const result = await bypassStonePassword();
      toast({
        title: "Bypass Iniciado",
        description: result.message || "Tentativa de bypass de senha iniciada",
      });
    } catch (error: any) {
      toast({
        title: "Erro no Bypass",
        description: error.message || "Falha ao contornar senha",
        variant: "destructive"
      });
    }
  };

  const getConnectionType = (device: USBDevice | null): 'USB' | 'BLUETOOTH' | 'UNKNOWN' => {
    if (!device) return 'UNKNOWN';
    
    // IDs específicos para Stone PPC930
    const stoneIds = [
      { vendorId: 0x0483, productId: 0x5740 }, // USB
      { vendorId: 0x0403, productId: 0x6001 }, // USB
      { vendorId: 0x10C4, productId: 0xEA60 }, // USB
      { vendorId: 0x067B, productId: 0x2303 }, // USB
      { vendorId: 0x1A86, productId: 0x7523 }  // USB
    ];
    
    const isStone = stoneIds.some(id => 
      id.vendorId === device.vendorId && id.productId === device.productId
    );
    
    return isStone ? 'USB' : 'BLUETOOTH';
  };

  const connectionType = getConnectionType(deviceInfo);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Pinpad Stone PPC930
        </CardTitle>
        <CardDescription>
          Configuração específica para pinpads Stone e senha de lojista
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        
        {/* Status do Dispositivo */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Status do Pinpad Stone</Label>
            <Badge variant={isStoneDetected ? "default" : "secondary"}>
              {isStoneDetected ? "Detectado" : "Não Detectado"}
            </Badge>
          </div>
          
          {deviceInfo && (
            <div className="text-sm space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-medium">Dispositivo:</span>
                <span>{deviceInfo.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium">Vendor ID:</span>
                <code className="text-xs">0x{deviceInfo.vendorId.toString(16).toUpperCase()}</code>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium">Product ID:</span>
                <code className="text-xs">0x{deviceInfo.productId.toString(16).toUpperCase()}</code>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium">Conexão:</span>
                <div className="flex items-center gap-1">
                  {connectionType === 'USB' ? <Usb className="h-3 w-3" /> : <Bluetooth className="h-3 w-3" />}
                  <span>{connectionType}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <Separator />

        {/* Configuração do Pinpad */}
        <div className="space-y-2">
          <Label>Configuração do Pinpad</Label>
          <Button 
            onClick={handleConfigureStone}
            disabled={loading}
            className="w-full"
          >
            <Settings className="h-4 w-4 mr-2" />
            Configurar Pinpad Stone
          </Button>
        </div>

        <Separator />

        {/* Senha de Lojista */}
        <div className="space-y-2">
          <Label>Senha de Lojista</Label>
          
          {showPasswordInput ? (
            <div className="space-y-2">
              <Input
                type="password"
                value={stonePassword}
                onChange={(e) => setStonePasswordState(e.target.value)}
                placeholder="Digite a senha de lojista"
              />
              <div className="flex gap-2">
                <Button 
                  onClick={handleSetPassword}
                  disabled={loading}
                  size="sm"
                >
                  <Key className="h-4 w-4 mr-2" />
                  Salvar Senha
                </Button>
                <Button 
                  onClick={() => setShowPasswordInput(false)}
                  variant="outline"
                  size="sm"
                >
                  Cancelar
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 bg-muted rounded">
                <span className="text-sm">Senha atual: {stonePassword}</span>
                <Button 
                  onClick={() => setShowPasswordInput(true)}
                  variant="ghost"
                  size="sm"
                >
                  <Key className="h-4 w-4" />
                </Button>
              </div>
              <Button 
                onClick={handleBypassPassword}
                disabled={loading}
                variant="outline"
                className="w-full"
              >
                <Shield className="h-4 w-4 mr-2" />
                Contornar Senha
              </Button>
            </div>
          )}
        </div>

        <Separator />

        {/* Alertas */}
        {error && (
          <Alert variant="destructive">
            <XCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {isStoneDetected && connectionType === 'BLUETOOTH' && (
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Pinpad Stone detectado via Bluetooth. Para melhor compatibilidade, 
              considere usar conexão USB.
            </AlertDescription>
          </Alert>
        )}

        {!isStoneDetected && (
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Nenhum pinpad Stone detectado. Verifique se o PPC930 está conectado 
              via USB ou Bluetooth.
            </AlertDescription>
          </Alert>
        )}

        {/* Informações Adicionais */}
        <div className="text-xs text-muted-foreground space-y-1">
          <div>• PPC930 da Stone suporta conexão USB e Bluetooth</div>
          <div>• Senha padrão: 123456</div>
          <div>• Para resetar senha, contate o suporte Stone</div>
        </div>

      </CardContent>
    </Card>
  );
}; 