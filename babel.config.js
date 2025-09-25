module.exports = {
  presets: ['babel-preset-expo'],
  plugins: [
    ['babel-plugin-module-resolver', {
      root: ['./'],
      alias: {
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
      },
    }],
    'react-native-reanimated/plugin', // 👈 Add this
  ],
};
