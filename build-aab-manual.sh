#!/bin/bash

# Manual AAB Build Script for Auto Swift
# This script creates an AAB using the traditional Android build process

echo "🚀 Auto Swift Manual AAB Build Script"
echo "======================================"

# Set up environment
export ANDROID_HOME="$HOME/Library/Android/sdk"
export PATH="/opt/homebrew/opt/openjdk@17/bin:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools:$PATH"

echo "✅ Environment set up:"
echo "   Java: $(java -version 2>&1 | head -n 1)"
echo "   Android SDK: $ANDROID_HOME"

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Please run this script from the project root directory"
    exit 1
fi

echo "✅ Project directory confirmed"

# Step 1: Export the bundle
echo "📱 Step 1: Exporting Android bundle..."
npx expo export --platform android --output-dir ./aab-export

if [ $? -ne 0 ]; then
    echo "❌ Bundle export failed"
    exit 1
fi

echo "✅ Bundle exported successfully"

# Step 2: Prebuild Android project
echo "🔧 Step 2: Prebuilding Android project..."
npx expo prebuild --platform android --clean

if [ $? -ne 0 ]; then
    echo "❌ Prebuild failed"
    exit 1
fi

echo "✅ Android project prebuilt successfully"

# Step 3: Fix NDK version in build.gradle
echo "🔧 Step 3: Fixing NDK configuration..."
sed -i '' 's/ndkVersion rootProject.ext.ndkVersion/ndkVersion "26.1.10909125"/' android/app/build.gradle

echo "✅ NDK configuration updated"

# Step 4: Create local.properties if it doesn't exist
echo "🔧 Step 4: Setting up local.properties..."
if [ ! -f "android/local.properties" ]; then
    echo "sdk.dir=$ANDROID_HOME" > android/local.properties
    echo "✅ local.properties created"
else
    echo "✅ local.properties already exists"
fi

# Step 5: Build the AAB
echo "🏗️  Step 5: Building AAB..."
cd android

# Try to build with different approaches
echo "🌐 Attempting build with network..."
if ./gradlew bundleRelease; then
    echo "✅ AAB built successfully!"
    echo "📁 AAB location: android/app/build/outputs/bundle/release/app-release.aab"
    
    # Show file info
    if [ -f "app/build/outputs/bundle/release/app-release.aab" ]; then
        echo "📊 AAB file info:"
        ls -lh app/build/outputs/bundle/release/app-release.aab
        echo ""
        echo "🎉 SUCCESS! Your AAB is ready for upload to Google Play Store!"
        echo "📍 Location: $(pwd)/app/build/outputs/bundle/release/app-release.aab"
    fi
    exit 0
fi

echo "⚠️  Network build failed, trying offline mode..."
if ./gradlew bundleRelease --offline; then
    echo "✅ AAB built successfully in offline mode!"
    echo "📁 AAB location: android/app/build/outputs/bundle/release/app-release.aab"
    
    # Show file info
    if [ -f "app/build/outputs/bundle/release/app-release.aab" ]; then
        echo "📊 AAB file info:"
        ls -lh app/build/outputs/bundle/release/app-release.aab
        echo ""
        echo "🎉 SUCCESS! Your AAB is ready for upload to Google Play Store!"
        echo "📍 Location: $(pwd)/app/build/outputs/bundle/release/app-release.aab"
    fi
    exit 0
fi

echo "❌ Both network and offline builds failed."
echo ""
echo "🔧 Alternative approaches:"
echo "1. Use EAS Build: eas build -p android --profile production"
echo "2. Use Android Studio to build the AAB"
echo "3. Check network connectivity and try again"
echo "4. Verify all dependencies are installed"
echo ""
echo "📋 Build artifacts created:"
echo "   - aab-export/ (Expo bundle)"
echo "   - android/ (Native Android project)"
echo ""
echo "💡 You can also try opening the android/ folder in Android Studio"
echo "   and building the AAB from there using Build > Generate Signed Bundle/APK"
