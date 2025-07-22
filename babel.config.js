module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@screens': ['./src/screens'],
          '@navigation': ['./src/navigation'],
          '@types': ['./src/types'],
          '@components': ['./src/components'],
          '@utils': ['./src/utils'],
          '@assets': ['./src/assets'],
          '@constants': ['./src/constants'],
        },
      },
    ],
  ],
};
