#!/bin/bash

# 🔧 SCRIPT DE DIAGNÓSTICO - Maquininha PayGO
# Autor: Sistema Top Lavanderia
# Versão: 1.0

echo "🔧 DIAGNÓSTICO MAQUININHA PAYGO"
echo "=================================="
echo ""

# Verificar se ADB está disponível
if ! command -v adb &> /dev/null; then
    echo "❌ ADB não encontrado. Instale o Android SDK."
    exit 1
fi

# Verificar conexão com dispositivo
echo "📱 Verificando dispositivo Android..."
adb devices

# Verificar se há dispositivos conectados
DEVICES=$(adb devices | grep -v "List of devices" | grep -v "^$" | wc -l)
if [ $DEVICES -eq 0 ]; then
    echo "❌ Nenhum dispositivo Android conectado"
    echo "💡 Conecte o tablet via USB e ative USB Debugging"
    exit 1
fi

echo "✅ Dispositivo conectado"
echo ""

# Informações do dispositivo
echo "📋 INFORMAÇÕES DO DISPOSITIVO:"
echo "Modelo: $(adb shell getprop ro.product.model)"
echo "Android: $(adb shell getprop ro.build.version.release)"
echo "SDK: $(adb shell getprop ro.build.version.sdk)"
echo ""

# Verificar app PayGO
echo "🔍 VERIFICANDO APP PAYGO:"
PAYGO_INSTALLED=$(adb shell pm list packages | grep "br.com.setis.paygo")
if [ -n "$PAYGO_INSTALLED" ]; then
    echo "✅ App PayGO instalado"
    PAYGO_VERSION=$(adb shell dumpsys package br.com.setis.paygo | grep "versionName" | head -1)
    echo "Versão: $PAYGO_VERSION"
else
    echo "❌ App PayGO não instalado"
    echo "💡 Instale o app PayGO primeiro"
fi
echo ""

# Verificar dispositivos USB
echo "🔌 VERIFICANDO DISPOSITIVOS USB:"
USB_DEVICES=$(adb shell lsusb 2>/dev/null)
if [ -n "$USB_DEVICES" ]; then
    echo "Dispositivos USB conectados:"
    echo "$USB_DEVICES"
    
    # Verificar pinpads específicos
    STONE_PINPAD=$(echo "$USB_DEVICES" | grep "0483:5740")
    if [ -n "$STONE_PINPAD" ]; then
        echo "✅ Stone Pinpad detectado"
    fi
    
    PAYGO_TERMINAL=$(echo "$USB_DEVICES" | grep -i "paygo")
    if [ -n "$PAYGO_TERMINAL" ]; then
        echo "✅ Terminal PayGO detectado"
    fi
else
    echo "❌ Nenhum dispositivo USB detectado"
fi
echo ""

# Verificar Bluetooth
echo "📶 VERIFICANDO BLUETOOTH:"
BLUETOOTH_STATUS=$(adb shell dumpsys bluetooth | grep "Bluetooth" | head -1)
if [ -n "$BLUETOOTH_STATUS" ]; then
    echo "✅ Bluetooth ativo"
else
    echo "❌ Bluetooth não ativo"
fi
echo ""

# Verificar permissões
echo "🔐 VERIFICANDO PERMISSÕES:"
PERMISSIONS=(
    "android.permission.BLUETOOTH"
    "android.permission.ACCESS_FINE_LOCATION"
    "android.permission.INTERNET"
)

for permission in "${PERMISSIONS[@]}"; do
    PERMISSION_STATUS=$(adb shell dumpsys package br.com.setis.paygo | grep "$permission")
    if [ -n "$PERMISSION_STATUS" ]; then
        echo "✅ $permission"
    else
        echo "❌ $permission"
    fi
done
echo ""

# Verificar logs do PayGO
echo "📝 ÚLTIMOS LOGS PAYGO:"
PAYGO_LOGS=$(adb logcat -d | grep -i "paygo" | tail -10)
if [ -n "$PAYGO_LOGS" ]; then
    echo "$PAYGO_LOGS"
else
    echo "Nenhum log PayGO encontrado"
fi
echo ""

# Verificar logs USB
echo "📝 ÚLTIMOS LOGS USB:"
USB_LOGS=$(adb logcat -d | grep -i "usb" | tail -10)
if [ -n "$USB_LOGS" ]; then
    echo "$USB_LOGS"
else
    echo "Nenhum log USB encontrado"
fi
echo ""

# Recomendações
echo "💡 RECOMENDAÇÕES:"
echo ""

if [ -z "$PAYGO_INSTALLED" ]; then
    echo "1. 📱 Instalar app PayGO"
    echo "   - Baixar versão mais recente"
    echo "   - Instalar via ADB: adb install PayGO.apk"
fi

if [ -z "$USB_DEVICES" ]; then
    echo "2. 🔌 Verificar conexão USB"
    echo "   - Testar outro cabo USB"
    echo "   - Verificar se maquininha está ligada"
    echo "   - Testar em outro dispositivo"
fi

if [ -z "$BLUETOOTH_STATUS" ]; then
    echo "3. 📶 Ativar Bluetooth"
    echo "   - Ir em Configurações > Bluetooth"
    echo "   - Ativar Bluetooth"
    echo "   - Parear com a maquininha"
fi

echo ""
echo "4. 🔄 Recompilar app com integração"
echo "   - cd android && ./gradlew clean"
echo "   - ./gradlew assembleDebug"
echo "   - adb install app-debug.apk"

echo ""
echo "5. 🧪 Testar app PayGO independentemente"
echo "   - Abrir app PayGO"
echo "   - Configurar terminal"
echo "   - Testar pagamento direto"

echo ""
echo "🎯 RESULTADO DO DIAGNÓSTICO:"
echo "=============================="

if [ -n "$PAYGO_INSTALLED" ] && [ -n "$USB_DEVICES" ]; then
    echo "✅ Sistema básico funcionando"
    echo "💡 Verificar configurações específicas do terminal"
elif [ -n "$PAYGO_INSTALLED" ]; then
    echo "⚠️ App PayGO OK, mas sem dispositivos USB"
    echo "💡 Verificar conexão física da maquininha"
else
    echo "❌ Problemas básicos identificados"
    echo "💡 Seguir recomendações acima"
fi

echo ""
echo "📞 Para suporte técnico, consulte:"
echo "- Documentação PayGO"
echo "- Logs detalhados do sistema"
echo "- Contato fornecedor da maquininha" 