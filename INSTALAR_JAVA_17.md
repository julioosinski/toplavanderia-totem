# 🔧 INSTALAÇÃO JAVA 17 - Gerar APK

## ❌ **PROBLEMA IDENTIFICADO**

O sistema está usando **Java 11**, mas o **Android Gradle Plugin requer Java 17** para gerar o APK.

---

## 🚀 **SOLUÇÃO RÁPIDA**

### **Opção 1: Instalar Java 17 (Recomendado)**

#### **Passo 1: Baixar Java 17**
1. Acesse: https://adoptium.net/temurin/releases/
2. Baixe **Eclipse Temurin 17** para Windows
3. Execute o instalador

#### **Passo 2: Configurar JAVA_HOME**
```powershell
# Abra PowerShell como Administrador
# Configure JAVA_HOME para Java 17
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot"
```

#### **Passo 3: Verificar Instalação**
```powershell
java -version
# Deve mostrar: openjdk version "17.x.x"
```

### **Opção 2: Usar Android Studio (Mais Fácil)**

#### **Passo 1: Abrir Android Studio**
```bash
npx cap open android
```

#### **Passo 2: Gerar APK no Android Studio**
1. Aguarde a sincronização
2. Vá em **Build** > **Build Bundle(s) / APK(s)** > **Build APK(s)**
3. O APK será gerado em: `android/app/build/outputs/apk/debug/app-debug.apk`

---

## 📱 **APÓS INSTALAR JAVA 17**

### **Gerar APK via Linha de Comando:**
```bash
# Voltar para o diretório do projeto
cd android

# Gerar APK debug
.\gradlew assembleDebug

# Gerar APK release (assinado)
.\gradlew assembleRelease
```

### **Verificar APK Gerado:**
```bash
# Verificar se o APK foi criado
dir app\build\outputs\apk\debug\
dir app\build\outputs\apk\release\
```

---

## 🔧 **CONFIGURAÇÕES ALTERNATIVAS**

### **Configurar gradle.properties:**
```properties
# Adicionar em android/gradle.properties
org.gradle.java.home=C:\\Program Files\\Eclipse Adoptium\\jdk-17.x.x-hotspot
```

### **Verificar Android Studio:**
1. Abra Android Studio
2. Vá em **File** > **Settings** > **Build, Execution, Deployment** > **Build Tools** > **Gradle**
3. Configure **Gradle JDK** para Java 17

---

## ✅ **CHECKLIST**

- [ ] Java 17 instalado
- [ ] JAVA_HOME configurado
- [ ] Android Studio aberto
- [ ] APK gerado
- [ ] APK copiado para PACOTE_INSTALACAO

---

## 📞 **SUPORTE**

Se tiver problemas:
1. **Use Android Studio** (mais fácil)
2. **Instale Java 17** seguindo o guia
3. **Verifique JAVA_HOME** está correto

---

**🎯 RESULTADO:** APK gerado e pronto para instalar no tablet! 