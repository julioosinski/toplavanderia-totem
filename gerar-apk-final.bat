@echo off
chcp 65001 >nul
echo.
echo ========================================
echo    GERADOR DE APK - TOTEM LAVANDERIA
echo ========================================
echo.

echo [1/6] Verificando ambiente...
if not exist "node_modules" (
    echo ❌ Node modules não encontrados. Instalando...
    npm install
    if errorlevel 1 (
        echo ❌ Erro ao instalar dependências
        pause
        exit /b 1
    )
) else (
    echo ✅ Dependências já instaladas
)

echo.
echo [2/6] Gerando build da aplicação...
npm run build
if errorlevel 1 (
    echo ❌ Erro no build da aplicação
    pause
    exit /b 1
)
echo ✅ Build gerado com sucesso

echo.
echo [3/6] Sincronizando com Capacitor...
npx cap sync android
if errorlevel 1 (
    echo ❌ Erro na sincronização
    pause
    exit /b 1
)
echo ✅ Sincronização concluída

echo.
echo [4/6] Verificando Android Studio...
where studio >nul 2>&1
if errorlevel 1 (
    echo ⚠️  Android Studio não encontrado no PATH
    echo 📋 Instruções para build manual:
    echo    1. Execute: npx cap open android
    echo    2. No Android Studio: Build > Build Bundle(s) / APK(s) > Build APK(s)
    echo    3. O APK será gerado em: android/app/build/outputs/apk/debug/
    echo.
    echo 🚀 Abrindo Android Studio...
    npx cap open android
) else (
    echo ✅ Android Studio encontrado
    echo 🚀 Gerando APK...
    npx cap run android --prod
    if errorlevel 1 (
        echo ⚠️  Build via linha de comando falhou
        echo 🚀 Abrindo Android Studio para build manual...
        npx cap open android
    ) else (
        echo ✅ APK gerado com sucesso!
    )
)

echo.
echo [5/6] Criando pacote de instalação...
if not exist "PACOTE_INSTALACAO" mkdir PACOTE_INSTALACAO

copy "INSTALACAO_TABLET_COMPLETA.md" "PACOTE_INSTALACAO\"
copy "GUIDE_TABLET_ANDROID_TOTEM.md" "PACOTE_INSTALACAO\"
copy "tablet-config.json" "PACOTE_INSTALACAO\"
copy "RESUMO_TABLET_TOTEM.md" "PACOTE_INSTALACAO\"

echo ✅ Pacote de instalação criado

echo.
echo [6/6] Verificando APK...
if exist "android\app\build\outputs\apk\release\app-release.apk" (
    copy "android\app\build\outputs\apk\release\app-release.apk" "PACOTE_INSTALACAO\"
    echo ✅ APK copiado para o pacote
) else if exist "android\app\build\outputs\apk\debug\app-debug.apk" (
    copy "android\app\build\outputs\apk\debug\app-debug.apk" "PACOTE_INSTALACAO\"
    echo ✅ APK debug copiado para o pacote
) else (
    echo ⚠️  APK não encontrado. Verifique se o build foi concluído.
)

echo.
echo ========================================
echo           PROCESSO CONCLUÍDO!
echo ========================================
echo.
echo 📁 Pacote de instalação criado em: PACOTE_INSTALACAO\
echo.
echo 📋 Arquivos incluídos:
echo    - APK da aplicação
echo    - Guia de instalação
echo    - Configurações do tablet
echo    - Documentação técnica
echo.
echo 🚀 Próximos passos:
echo    1. Copie a pasta PACOTE_INSTALACAO para o tablet
echo    2. Siga o guia INSTALACAO_TABLET_COMPLETA.md
echo    3. Instale o APK no tablet
echo    4. Configure rede e PayGO
echo.
echo 📞 Suporte: Consulte os arquivos de documentação
echo.
pause 