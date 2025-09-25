import type { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'Auto Swift',
  slug: 'auto-swift',
  version: '1.0.3',
  orientation: 'default',
  icon: './assets/images/icon.png',
  scheme: 'myapp',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.autoswift.myapp',
    requireFullScreen: false,
    infoPlist: {
      CFBundleURLTypes: [
        {
          CFBundleURLSchemes: [
            process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID
              ? `com.googleusercontent.apps.${process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID.replace('.apps.googleusercontent.com', '')}`
              : 'com.googleusercontent.apps.REPLACE_ME',
          ],
        },
      ],
    },
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/images/adaptive-icon.png',
      backgroundColor: '#ffffff',
    },
    permissions: ['CAMERA', 'READ_EXTERNAL_STORAGE', 'WRITE_EXTERNAL_STORAGE', 'INTERNET'],
    package: 'com.autoswift.myapp',
    versionCode: 2,
  },
  web: {
    bundler: 'metro',
    output: 'static',
    favicon: './assets/images/favicon.png',
  },
  plugins: [
    'expo-router',
    '@react-native-google-signin/google-signin',
    [
      'expo-splash-screen',
      {
        image: './assets/images/splash-icon.png',
        imageWidth: 200,
        resizeMode: 'contain',
        backgroundColor: '#ffffff',
      },
    ],
    'expo-font',
    'expo-secure-store',
    'expo-web-browser',
  ],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    router: {},
    eas: {
      projectId: '7916fea6-0a0a-4b3f-b331-a808a0f5c9af', // 👈 your new EAS project ID
    },
  },
  owner: 'olaro', // 👈 your Expo username
};

export default config;
