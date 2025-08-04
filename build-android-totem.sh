#!/bin/bash

# Script de Build Automatizado - Totem Android Lavanderia
# Autor: Sistema Lavanderia
# Versão: 1.0.0

echo "🚀 Iniciando build do Totem Android..."
echo "======================================"

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado. Instale o Node.js 18+ primeiro."
    exit 1
fi

# Verificar se npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm não encontrado. Instale o npm primeiro."
    exit 1
fi

# Verificar se Capacitor CLI está instalado
if ! command -v npx &> /dev/null; then
    echo "❌ npx não encontrado. Instale o npx primeiro."
    exit 1
fi

echo "✅ Dependências básicas verificadas"

# Instalar dependências
echo "📦 Instalando dependências..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Erro ao instalar dependências"
    exit 1
fi

echo "✅ Dependências instaladas"

# Gerar build da aplicação web
echo "🔨 Gerando build da aplicação web..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Erro no build da aplicação web"
    exit 1
fi

echo "✅ Build web gerado"

# Verificar se a pasta dist foi criada
if [ ! -d "dist" ]; then
    echo "❌ Pasta dist não encontrada após build"
    exit 1
fi

echo "✅ Pasta dist verificada"

# Sincronizar com Capacitor
echo "🔄 Sincronizando com Capacitor..."
npx cap sync android

if [ $? -ne 0 ]; then
    echo "❌ Erro na sincronização com Capacitor"
    exit 1
fi

echo "✅ Sincronização concluída"

# Verificar se Android Studio está disponível
if command -v studio &> /dev/null || command -v android-studio &> /dev/null; then
    echo "🎯 Android Studio encontrado"
    
    # Tentar build via linha de comando
    echo "📱 Gerando APK..."
    npx cap run android --prod
    
    if [ $? -eq 0 ]; then
        echo "✅ APK gerado com sucesso!"
        echo ""
        echo "📁 Localização do APK:"
        echo "   android/app/build/outputs/apk/release/app-release.apk"
        echo ""
        echo "📋 Próximos passos:"
        echo "   1. Copie o APK para o tablet Android"
        echo "   2. Ative 'Fontes desconhecidas' no tablet"
        echo "   3. Instale o APK"
        echo "   4. Configure modo kiosk"
        echo ""
        echo "📖 Consulte o guia GUIDE_TABLET_ANDROID_TOTEM.md para instruções detalhadas"
    else
        echo "⚠️  Build via linha de comando falhou"
        echo "🔄 Abrindo Android Studio para build manual..."
        npx cap open android
    fi
else
    echo "⚠️  Android Studio não encontrado"
    echo "🔄 Abrindo projeto no Android Studio..."
    npx cap open android
    
    echo ""
    echo "📋 Instruções para build manual:"
    echo "   1. No Android Studio, aguarde a sincronização"
    echo "   2. Vá em Build > Build Bundle(s) / APK(s) > Build APK(s)"
    echo "   3. O APK será gerado em: android/app/build/outputs/apk/debug/"
    echo "   4. Copie o APK para o tablet"
fi

echo ""
echo "🎉 Processo de build concluído!"
echo "======================================" 