import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Settings, TestTube, Save, AlertTriangle, CheckCircle } from 'lucide-react';
import { TEF_CONFIG, validateTEFConfig, handleTEFError } from '@/config/tef';

interface TEFConfigurationWidgetProps {
  onSave: (config: any) => void;
  onTest: (config: any) => void;
}

export const TEFConfigurationWidget: React.FC<TEFConfigurationWidgetProps> = ({
  onSave,
  onTest
}) => {
  const [config, setConfig] = useState({
    host: TEF_CONFIG.development.host,
    port: TEF_CONFIG.development.port,
    timeout: TEF_CONFIG.development.timeout,
    retryAttempts: TEF_CONFIG.development.retryAttempts,
    retryDelay: TEF_CONFIG.development.retryDelay,
    automationKey: TEF_CONFIG.development.automationKey,
    merchantId: TEF_CONFIG.development.merchantId,
    terminalId: TEF_CONFIG.development.terminalId
  });

  const [errors, setErrors] = useState<string[]>([]);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleInputChange = (field: string, value: string | number) => {
    setConfig(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Limpar erros quando usuário edita
    if (errors.length > 0) {
      setErrors([]);
    }
  };

  const handleSave = () => {
    const validationErrors = validateTEFConfig(config);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave(config);
    setErrors([]);
  };

  const handleTest = async () => {
    setIsTesting(true);
    setTestResult(null);

    try {
      await onTest(config);
      setTestResult({ success: true, message: 'Conexão TEF testada com sucesso!' });
    } catch (error) {
      setTestResult({ 
        success: false, 
        message: handleTEFError(error) 
      });
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* TEF Configuration */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Configuração TEF Elgin</CardTitle>
              <CardDescription>
                Configure os parâmetros de conexão com o terminal TEF
              </CardDescription>
            </div>
            <Settings className="h-5 w-5 text-muted-foreground" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Connection Settings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="host">IP do Terminal TEF</Label>
              <Input
                id="host"
                type="text"
                value={config.host}
                onChange={(e) => handleInputChange('host', e.target.value)}
                placeholder="192.168.1.100"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="port">Porta</Label>
              <Input
                id="port"
                type="number"
                value={config.port}
                onChange={(e) => handleInputChange('port', parseInt(e.target.value))}
                placeholder="4096"
              />
            </div>
          </div>

          {/* Timeout Settings */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="timeout">Timeout (ms)</Label>
              <Input
                id="timeout"
                type="number"
                value={config.timeout}
                onChange={(e) => handleInputChange('timeout', parseInt(e.target.value))}
                placeholder="30000"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="retryAttempts">Tentativas de Retry</Label>
              <Input
                id="retryAttempts"
                type="number"
                value={config.retryAttempts}
                onChange={(e) => handleInputChange('retryAttempts', parseInt(e.target.value))}
                placeholder="3"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="retryDelay">Delay entre Tentativas (ms)</Label>
              <Input
                id="retryDelay"
                type="number"
                value={config.retryDelay}
                onChange={(e) => handleInputChange('retryDelay', parseInt(e.target.value))}
                placeholder="2000"
              />
            </div>
          </div>

          {/* Authentication Settings */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="automationKey">Chave de Automação</Label>
              <Input
                id="automationKey"
                type="text"
                value={config.automationKey}
                onChange={(e) => handleInputChange('automationKey', e.target.value)}
                placeholder="TEF_ELGIN_KEY"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="merchantId">Merchant ID</Label>
              <Input
                id="merchantId"
                type="text"
                value={config.merchantId}
                onChange={(e) => handleInputChange('merchantId', e.target.value)}
                placeholder="TEF_MERCHANT_ID"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="terminalId">Terminal ID</Label>
              <Input
                id="terminalId"
                type="text"
                value={config.terminalId}
                onChange={(e) => handleInputChange('terminalId', e.target.value)}
                placeholder="TEF_TERMINAL_ID"
              />
            </div>
          </div>

          {/* Current Configuration Display */}
          <div className="bg-muted p-4 rounded-lg">
            <h4 className="font-medium mb-2">Configuração Atual:</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
              <div>
                <span className="text-muted-foreground">IP:</span>
                <Badge variant="outline" className="ml-1">{config.host}</Badge>
              </div>
              <div>
                <span className="text-muted-foreground">Porta:</span>
                <Badge variant="outline" className="ml-1">{config.port}</Badge>
              </div>
              <div>
                <span className="text-muted-foreground">Timeout:</span>
                <Badge variant="outline" className="ml-1">{config.timeout}ms</Badge>
              </div>
              <div>
                <span className="text-muted-foreground">Retry:</span>
                <Badge variant="outline" className="ml-1">{config.retryAttempts}x</Badge>
              </div>
            </div>
          </div>

          {/* Error Messages */}
          {errors.length > 0 && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <ul className="list-disc list-inside">
                  {errors.map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          )}

          {/* Test Result */}
          {testResult && (
            <Alert variant={testResult.success ? "default" : "destructive"}>
              {testResult.success ? (
                <CheckCircle className="h-4 w-4" />
              ) : (
                <AlertTriangle className="h-4 w-4" />
              )}
              <AlertDescription>{testResult.message}</AlertDescription>
            </Alert>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button onClick={handleSave} className="flex-1">
              <Save className="h-4 w-4 mr-2" />
              Salvar Configuração
            </Button>
            <Button 
              onClick={handleTest} 
              disabled={isTesting}
              variant="outline"
            >
              <TestTube className="h-4 w-4 mr-2" />
              {isTesting ? 'Testando...' : 'Testar Conexão'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Configuration Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Dicas de Configuração</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex items-start gap-2">
            <Badge variant="outline" className="mt-0.5">IP</Badge>
            <span>Use o IP do terminal TEF na rede local (ex: 192.168.1.100)</span>
          </div>
          <div className="flex items-start gap-2">
            <Badge variant="outline" className="mt-0.5">Porta</Badge>
            <span>Porta padrão do TEF Elgin é 4096</span>
          </div>
          <div className="flex items-start gap-2">
            <Badge variant="outline" className="mt-0.5">Timeout</Badge>
            <span>Recomendado: 30000ms (30 segundos) para operações normais</span>
          </div>
          <div className="flex items-start gap-2">
            <Badge variant="outline" className="mt-0.5">Retry</Badge>
            <span>3 tentativas com 2 segundos de delay entre elas</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}; 