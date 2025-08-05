import { supabase } from '@/integrations/supabase/client';

export interface ConfigStorage {
  saveConfig(key: string, value: any): Promise<void>;
  loadConfig(key: string): Promise<any>;
  deleteConfig(key: string): Promise<void>;
  listConfigs(): Promise<string[]>;
}

class LocalConfigStorage implements ConfigStorage {
  private storageKey = 'toplavanderia_configs';

  async saveConfig(key: string, value: any): Promise<void> {
    try {
      const configs = await this.getAllConfigs();
      configs[key] = {
        value,
        timestamp: new Date().toISOString(),
        version: '1.0'
      };
      
      localStorage.setItem(this.storageKey, JSON.stringify(configs));
      console.log(`Configuração salva localmente: ${key}`);
    } catch (error) {
      console.error('Erro ao salvar configuração local:', error);
      throw error;
    }
  }

  async loadConfig(key: string): Promise<any> {
    try {
      const configs = await this.getAllConfigs();
      const config = configs[key];
      return config ? config.value : null;
    } catch (error) {
      console.error('Erro ao carregar configuração local:', error);
      return null;
    }
  }

  async deleteConfig(key: string): Promise<void> {
    try {
      const configs = await this.getAllConfigs();
      delete configs[key];
      localStorage.setItem(this.storageKey, JSON.stringify(configs));
    } catch (error) {
      console.error('Erro ao deletar configuração local:', error);
      throw error;
    }
  }

  async listConfigs(): Promise<string[]> {
    try {
      const configs = await this.getAllConfigs();
      return Object.keys(configs);
    } catch (error) {
      console.error('Erro ao listar configurações locais:', error);
      return [];
    }
  }

  private async getAllConfigs(): Promise<Record<string, any>> {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : {};
    } catch (error) {
      console.error('Erro ao obter configurações locais:', error);
      return {};
    }
  }
}

class SupabaseConfigStorage implements ConfigStorage {
  async saveConfig(key: string, value: any): Promise<void> {
    try {
      // Verificar se já existe uma configuração
      const { data: existing } = await supabase
        .from('system_settings')
        .select('id')
        .limit(1)
        .single();

      const configData = {
        [key]: value,
        updated_at: new Date().toISOString(),
      };

      let error;
      if (existing) {
        // Atualizar configuração existente
        ({ error } = await supabase
          .from('system_settings')
          .update(configData)
          .eq('id', existing.id));
      } else {
        // Inserir nova configuração
        ({ error } = await supabase
          .from('system_settings')
          .insert(configData));
      }

      if (error) throw error;
      console.log(`Configuração salva no Supabase: ${key}`);
    } catch (error) {
      console.error('Erro ao salvar configuração no Supabase:', error);
      throw error;
    }
  }

  async loadConfig(key: string): Promise<any> {
    try {
      const { data, error } = await supabase
        .from('system_settings')
        .select(key)
        .limit(1)
        .single();

      if (error) throw error;
      return data ? data[key] : null;
    } catch (error) {
      console.error('Erro ao carregar configuração do Supabase:', error);
      return null;
    }
  }

  async deleteConfig(key: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('system_settings')
        .update({ [key]: null })
        .not('id', 'is', null);

      if (error) throw error;
    } catch (error) {
      console.error('Erro ao deletar configuração do Supabase:', error);
      throw error;
    }
  }

  async listConfigs(): Promise<string[]> {
    try {
      const { data, error } = await supabase
        .from('system_settings')
        .select('*')
        .limit(1)
        .single();

      if (error) throw error;
      return data ? Object.keys(data).filter(key => key !== 'id' && key !== 'created_at' && key !== 'updated_at') : [];
    } catch (error) {
      console.error('Erro ao listar configurações do Supabase:', error);
      return [];
    }
  }
}

class HybridConfigStorage implements ConfigStorage {
  private supabaseStorage: SupabaseConfigStorage;
  private localStorage: LocalConfigStorage;
  private useLocalFallback: boolean = false;

  constructor() {
    this.supabaseStorage = new SupabaseConfigStorage();
    this.localStorage = new LocalConfigStorage();
  }

  async saveConfig(key: string, value: any): Promise<void> {
    try {
      // Tentar salvar no Supabase primeiro
      if (!this.useLocalFallback) {
        await this.supabaseStorage.saveConfig(key, value);
        
        // Também salvar localmente como backup
        await this.localStorage.saveConfig(key, value);
        return;
      }
    } catch (error) {
      console.warn('Falha ao salvar no Supabase, usando localStorage:', error);
      this.useLocalFallback = true;
    }

    // Fallback para localStorage
    await this.localStorage.saveConfig(key, value);
  }

  async loadConfig(key: string): Promise<any> {
    try {
      // Tentar carregar do Supabase primeiro
      if (!this.useLocalFallback) {
        const supabaseValue = await this.supabaseStorage.loadConfig(key);
        if (supabaseValue !== null) {
          return supabaseValue;
        }
      }
    } catch (error) {
      console.warn('Falha ao carregar do Supabase, usando localStorage:', error);
      this.useLocalFallback = true;
    }

    // Fallback para localStorage
    return await this.localStorage.loadConfig(key);
  }

  async deleteConfig(key: string): Promise<void> {
    try {
      if (!this.useLocalFallback) {
        await this.supabaseStorage.deleteConfig(key);
      }
    } catch (error) {
      console.warn('Falha ao deletar do Supabase:', error);
    }

    // Sempre deletar localmente também
    await this.localStorage.deleteConfig(key);
  }

  async listConfigs(): Promise<string[]> {
    try {
      if (!this.useLocalFallback) {
        return await this.supabaseStorage.listConfigs();
      }
    } catch (error) {
      console.warn('Falha ao listar do Supabase, usando localStorage:', error);
      this.useLocalFallback = true;
    }

    return await this.localStorage.listConfigs();
  }

  isUsingLocalFallback(): boolean {
    return this.useLocalFallback;
  }
}

// Instância global do storage
export const configStorage = new HybridConfigStorage();

// Utilitários específicos para PayGO
export const paygoConfigStorage = {
  async savePayGOConfig(config: any): Promise<void> {
    await configStorage.saveConfig('paygo_config', config);
  },

  async loadPayGOConfig(): Promise<any> {
    return await configStorage.loadConfig('paygo_config');
  },

  async saveTEFConfig(config: any): Promise<void> {
    await configStorage.saveConfig('tef_config', config);
  },

  async loadTEFConfig(): Promise<any> {
    return await configStorage.loadConfig('tef_config');
  },

  async saveTabletConfig(config: any): Promise<void> {
    await configStorage.saveConfig('tablet_config', config);
  },

  async loadTabletConfig(): Promise<any> {
    return await configStorage.loadConfig('tablet_config');
  }
}; 