# 🔧 GUIA COMPLETO - Instalar Java 17 no Windows

## 🎯 **O QUE VOCÊ PRECISA**

### **Requisitos:**
- ✅ **Windows 10/11** (funciona em ambos)
- ✅ **Acesso à internet** para download
- ✅ **Permissões de administrador** (para instalação)
- ✅ **Espaço livre:** ~300MB

---

## 📥 **PASSO 1: BAIXAR JAVA 17**

### **Opção 1: Eclipse Temurin (Recomendado)**
1. **Acesse:** https://adoptium.net/temurin/releases/
2. **Selecione:**
   - **Version:** 17 (LTS)
   - **Operating System:** Windows
   - **Architecture:** x64
   - **Package Type:** JDK
3. **Baixe:** `OpenJDK17U-jdk_x64_windows_hotspot_17.x.x_x.msi`

### **Opção 2: Oracle JDK**
1. **Acesse:** https://www.oracle.com/java/technologies/downloads/
2. **Baixe:** Windows x64 Installer

### **Opção 3: Microsoft OpenJDK**
1. **Acesse:** https://docs.microsoft.com/en-us/java/openjdk/download
2. **Baixe:** Windows x64 MSI

---

## 🚀 **PASSO 2: INSTALAR JAVA 17**

### **Instalação Automática:**
1. **Execute o arquivo baixado** (.msi)
2. **Clique em "Next"**
3. **Aceite os termos de licença**
4. **Escolha diretório de instalação** (padrão: `C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot`)
5. **Clique em "Install"**
6. **Aguarde a instalação**
7. **Clique em "Finish"**

### **Verificar Instalação:**
```powershell
# Abra PowerShell e execute:
java -version
# Deve mostrar: openjdk version "17.x.x"
```

---

## ⚙️ **PASSO 3: CONFIGURAR JAVA_HOME**

### **Método 1: Variável de Ambiente (Recomendado)**

#### **Para Usuário Atual:**
1. **Pressione** `Win + R`
2. **Digite:** `sysdm.cpl`
3. **Clique em "Avançado"**
4. **Clique em "Variáveis de Ambiente"**
5. **Em "Variáveis do usuário", clique em "Novo"**
6. **Nome da variável:** `JAVA_HOME`
7. **Valor da variável:** `C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot`
8. **Clique em "OK"**

#### **Para Todos os Usuários:**
1. **Siga os passos acima**
2. **Em "Variáveis do sistema", clique em "Novo"**
3. **Configure JAVA_HOME**

### **Método 2: PowerShell (Temporário)**
```powershell
# Abra PowerShell como Administrador
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot"
$env:PATH = "$env:JAVA_HOME\bin;$env:PATH"
```

### **Método 3: Configurar no Projeto**
```properties
# Adicione em android/gradle.properties:
org.gradle.java.home=C:\\Program Files\\Eclipse Adoptium\\jdk-17.x.x-hotspot
```

---

## ✅ **PASSO 4: VERIFICAR INSTALAÇÃO**

### **Teste 1: Versão do Java**
```powershell
java -version
# Deve mostrar: openjdk version "17.x.x"
```

### **Teste 2: JAVA_HOME**
```powershell
echo $env:JAVA_HOME
# Deve mostrar o caminho do Java 17
```

### **Teste 3: Compilador Java**
```powershell
javac -version
# Deve mostrar a versão do compilador
```

---

## 🔧 **PASSO 5: CONFIGURAR ANDROID STUDIO**

### **Se o Android Studio já está aberto:**
1. **Vá em:** File > Settings (ou Ctrl+Alt+S)
2. **Navegue:** Build, Execution, Deployment > Build Tools > Gradle
3. **Configure:** Gradle JDK para Java 17
4. **Clique em "Apply" e "OK"**

### **Se vai abrir o Android Studio:**
1. **Execute:** `npx cap open android`
2. **Aguarde** a sincronização
3. **Configure** o Gradle JDK conforme acima

---

## 🚀 **PASSO 6: GERAR O APK**

### **Após instalar Java 17:**
```bash
# Voltar para o diretório do projeto
cd android

# Gerar APK debug
.\gradlew assembleDebug

# Verificar se foi gerado
dir app\build\outputs\apk\debug\
```

### **Ou usar Android Studio:**
1. **Aguarde** a sincronização
2. **Vá em:** Build > Build Bundle(s) / APK(s) > Build APK(s)
3. **Localização:** `android/app/build/outputs/apk/debug/app-debug.apk`

---

## 🚨 **PROBLEMAS COMUNS**

### **Problema: Java não encontrado**
**Solução:**
- Verifique se JAVA_HOME está configurado
- Reinicie o terminal/PowerShell
- Verifique se o caminho está correto

### **Problema: Permissão negada**
**Solução:**
- Execute PowerShell como Administrador
- Verifique se tem permissões de instalação

### **Problema: Android Studio não reconhece**
**Solução:**
- Reinicie o Android Studio
- Configure Gradle JDK manualmente
- Sincronize o projeto novamente

---

## 📋 **CHECKLIST DE INSTALAÇÃO**

- [ ] Java 17 baixado
- [ ] Java 17 instalado
- [ ] JAVA_HOME configurado
- [ ] Versão verificada (`java -version`)
- [ ] Android Studio configurado
- [ ] APK gerado com sucesso

---

## 📞 **SUPORTE**

### **Links Úteis:**
- **Download:** https://adoptium.net/temurin/releases/
- **Documentação:** https://docs.oracle.com/en/java/javase/17/
- **Troubleshooting:** https://adoptium.net/temurin/installation/

### **Comandos de Verificação:**
```powershell
# Verificar versão
java -version

# Verificar JAVA_HOME
echo $env:JAVA_HOME

# Verificar PATH
echo $env:PATH

# Listar Javas instalados
dir "C:\Program Files\Java"
dir "C:\Program Files\Eclipse Adoptium"
```

---

**🎯 RESULTADO:** Java 17 instalado e pronto para gerar o APK! 