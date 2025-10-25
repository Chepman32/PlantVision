module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    'react-native-reanimated/plugin',
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@': './src',
          '@features': './src/features',
          '@services': './src/services',
          '@ui': './src/ui',
          '@store': './src/store',
          '@assets': './src/assets',
        },
      },
    ],
  ],
};
