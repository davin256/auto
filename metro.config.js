// const { getDefaultConfig } = require('expo/metro-config');
// const config = getDefaultConfig(__dirname);

// // ⬇️ temporary workaround for the “stream” / Node core‑module error
// config.resolver.unstable_enablePackageExports = false;

// module.exports = config;

const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Support importing SVGs as components
config.transformer.babelTransformerPath = require.resolve('react-native-svg-transformer');

config.resolver.assetExts = config.resolver.assetExts.filter(ext => ext !== 'svg');
config.resolver.sourceExts.push('svg');

// Add path aliases
config.resolver.alias = {
  '@/src': './src',
  '@components': './src/components',
  '@constants': './src/constants',
  '@hooks': './src/hooks',
  '@layouts': './src/layouts',
  '@models': './src/models',
  '@navigation': './src/navigation',
  '@screens': './src/screens',
  '@services': './src/services',
  '@store': './src/store',
  '@utils': './src/utils',
  '@types': './src/types',
  '@': './',
};

// Optional workaround for "stream" error
config.resolver.unstable_enablePackageExports = false;

module.exports = config;