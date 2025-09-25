#!/bin/bash

# Auto Swift AAB Build Script
# This script helps build the Android App Bundle (AAB) for your Auto Swift app

echo "🚀 Auto Swift AAB Build Script"
echo "================================"

# Set Java path
export PATH="/opt/homebrew/opt/openjdk@17/bin:$PATH"

# Check if Java is available
if ! command -v java &> /dev/null; then
    echo "❌ Java not found. Please install Java 17 first:"
    echo "   brew install openjdk@17"
    echo "   sudo ln -sfn /opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk /Library/Java/JavaVirtualMachines/openjdk-17.jdk"
    exit 1
fi

echo "✅ Java found: $(java -version 2>&1 | head -n 1)"

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Please run this script from the project root directory"
    exit 1
fi

echo "✅ Project directory confirmed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install --legacy-peer-deps

# Export the bundle
echo "📱 Exporting Android bundle..."
npx expo export --platform android --output-dir ./aab-build

# Prebuild Android project
echo "🔧 Prebuilding Android project..."
npx expo prebuild --platform android

# Try to build AAB
echo "🏗️  Building AAB..."
cd android

# Try with network first
echo "🌐 Attempting build with network..."
if ./gradlew bundleRelease; then
    echo "✅ AAB built successfully!"
    echo "📁 AAB location: android/app/build/outputs/bundle/release/app-release.aab"
    exit 0
fi

echo "⚠️  Network build failed, trying offline mode..."
if ./gradlew bundleRelease --offline; then
    echo "✅ AAB built successfully in offline mode!"
    echo "📁 AAB location: android/app/build/outputs/bundle/release/app-release.aab"
    exit 0
fi

echo "❌ Both network and offline builds failed."
echo ""
echo "🔧 Manual build options:"
echo "1. Fix network connectivity and try again"
echo "2. Use EAS Build: eas build -p android --profile production"
echo "3. Use Android Studio to build the AAB"
echo "4. Check the android/app/build.gradle file for any issues"
echo ""
echo "📋 Build artifacts created:"
echo "   - aab-build/ (Expo bundle)"
echo "   - android/ (Native Android project)"
