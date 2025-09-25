@echo off
REM Firebase Installation Script for Expo Project (Windows)
REM This script installs Firebase and sets up the required dependencies

echo 🔥 Installing Firebase for Expo Project...

REM Install Firebase using Expo CLI (recommended method)
echo 📦 Installing Firebase SDK...
call npx expo install firebase

REM Install additional dependencies if needed
echo 📦 Checking additional dependencies...
call npx expo install expo-notifications expo-device expo-constants

REM Verify installation
echo ✅ Verifying Firebase installation...
call npm list firebase

echo 🎉 Firebase installation completed!
echo.
echo Next steps:
echo 1. Copy .env.example to .env
echo 2. Fill in your Firebase configuration values in .env
echo 3. Rebuild your app: npx expo run:android
echo.
echo Firebase configuration values can be found in:
echo - android/app/google-services.json (for Android)
echo - Firebase Console ^> Project Settings ^> General

pause