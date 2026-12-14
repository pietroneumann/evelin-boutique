@echo off
setlocal
cd /d "%~dp0" || goto falha
node -e "process.exit(process.versions.node.split('.')[0] === '24' ? 0 : 1)" >nul 2>&1
if errorlevel 1 (
    echo Instale ou selecione o Node.js 24 e tente novamente.
    goto falha
)
if not exist "node_modules\.bin\astro.cmd" (
    echo Dependencias ausentes. Execute npm ci --ignore-scripts nesta pasta.
    goto falha
)
set "ASTRO_TELEMETRY_DISABLED=1"
if /i "%~1"=="premium" goto premium
set "modo=preview"
if /i "%~1"=="dev" set "modo=dev"
if "%modo%"=="preview" if not exist "verificacao\v3-release-visual\catalogo-publico.json" (
    echo Build local ausente. Execute npm run v3:build -- verificacao/v3-release-visual
    goto falha
)
echo Abra o endereco Local exibido pelo Astro nesta janela.
echo Use Ctrl+C para encerrar o servidor.
call npm.cmd run v3:%modo% -- --open
if errorlevel 1 goto falha
exit /b 0

:premium
if not exist "verificacao\v3-release-premium-candidata\catalogo-publico.json" (
    echo Build Premium ausente. Execute npm run v3:build -- verificacao/v3-release-premium-candidata
    goto falha
)
echo Abra o endereco Local exibido pelo Astro nesta janela.
echo Use Ctrl+C para encerrar o servidor.
call npm.cmd exec -- astro preview --outDir ./verificacao/v3-release-premium-candidata --host 127.0.0.1 --port 4321 --ignore-lock --open
if errorlevel 1 goto falha
exit /b 0

:falha
echo A Evelin V3 nao iniciou. Confira a mensagem acima.
pause
exit /b 1
