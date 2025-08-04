# ⚡ RESUMO RÁPIDO - Instalar Java 17

## 🎯 **O QUE VOCÊ PRECISA**

### **Requisitos Mínimos:**
- ✅ **Windows 10/11**
- ✅ **Acesso à internet**
- ✅ **Permissões de administrador**
- ✅ **300MB espaço livre**

---

## 🚀 **PROCESSO RÁPIDO (5 minutos)**

### **1. Baixar Java 17**
- **Link:** https://adoptium.net/temurin/releases/
- **Selecione:** Version 17, Windows x64, JDK
- **Baixe:** Arquivo .msi (~300MB)

### **2. Instalar**
- **Execute** o arquivo .msi
- **Clique Next** até finalizar
- **Aguarde** instalação (~2 minutos)

### **3. Configurar JAVA_HOME**
```powershell
# Abra PowerShell como Administrador
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot"
$env:PATH = "$env:JAVA_HOME\bin;$env:PATH"
```

### **4. Verificar**
```powershell
java -version
# Deve mostrar: openjdk version "17.x.x"
```

### **5. Gerar APK**
```bash
cd android
.\gradlew assembleDebug
```

---

## 🔧 **CONFIGURAÇÃO ALTERNATIVA**

### **Se não quiser configurar JAVA_HOME:**
```properties
# Adicione em android/gradle.properties:
org.gradle.java.home=C:\\Program Files\\Eclipse Adoptium\\jdk-17.x.x-hotspot
```

---

## ✅ **CHECKLIST RÁPIDO**

- [ ] Java 17 baixado
- [ ] Java 17 instalado
- [ ] JAVA_HOME configurado
- [ ] `java -version` mostra versão 17
- [ ] APK gerado com sucesso

---

## 🚨 **PROBLEMAS COMUNS**

| Problema | Solução |
|----------|---------|
| Permissão negada | Execute como Administrador |
| Java não encontrado | Verifique JAVA_HOME |
| Android Studio não reconhece | Reinicie o Android Studio |

---

## 📞 **SUPORTE**

- **Guia Completo:** `GUIA_INSTALACAO_JAVA_17.md`
- **Download:** https://adoptium.net/temurin/releases/
- **Verificação:** `java -version`

---

**🎯 RESULTADO:** Java 17 instalado em ~5 minutos! 