@echo off
cd /d "%~dp0"
echo KALAM JEWELLERS Android project setup
where node >nul 2>nul || (echo Please install Node.js 20 or newer first.& pause & exit /b 1)
call npm install
if errorlevel 1 (echo Dependency installation failed. Check internet connection.& pause & exit /b 1)
if not exist android\gradlew.bat (
  call npx cap add android
  if errorlevel 1 (echo Could not create Android project.& pause & exit /b 1)
)
call npm run android:sync
if errorlevel 1 (echo Android sync failed.& pause & exit /b 1)
call npx cap open android
