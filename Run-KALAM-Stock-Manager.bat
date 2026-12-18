@echo off
cd /d "%~dp0"
if not exist node_modules (
  echo Installing required software packages. This may take a few minutes...
  call npm install
  if errorlevel 1 pause & exit /b 1
)
start "KALAM Stock Manager API" cmd /k "node server.mjs"
timeout /t 2 /nobreak >nul
start "KALAM Stock Manager App" cmd /k "npm run vite -- --host 0.0.0.0"
timeout /t 3 /nobreak >nul
start http://localhost:5173
 echo.
echo KALAM JEWELLERS Stock Manager is starting.
echo Keep both command windows open while using the software.
echo For mobile, connect to the same Wi-Fi and open http://YOUR-PC-IP:5173
pause
