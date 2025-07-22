# Alias Imports Setup

This project uses alias imports to make importing modules cleaner and more maintainable.

## Available Aliases

| Alias | Path | Description |
|-------|------|-------------|
| `@screens` | `src/screens` | Screen components |
| `@navigation` | `src/navigation` | Navigation configuration |
| `@types` | `src/types` | TypeScript type definitions |
| `@components` | `src/components` | Reusable UI components |
| `@utils` | `src/utils` | Utility functions |
| `@assets` | `src/assets` | Static assets (images, fonts, etc.) |
| `@constants` | `src/constants` | App constants (colors, strings, etc.) |

## Usage Examples

### Before (Relative Imports)
```typescript
import HomeScreen from '../screens/HomeScreen';
import { RootStackParamList } from '../types/navigation';
import Button from '../components/Button';
import { formatCurrency } from '../utils/currency';
```

### After (Alias Imports)
```typescript
import HomeScreen from '@screens/HomeScreen';
import { RootStackParamList } from '@types/navigation';
import Button from '@components/Button';
import { formatCurrency } from '@utils/currency';
```

## Configuration Files

### 1. Babel Configuration (`babel.config.js`)
```javascript
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@screens': './src/screens',
          '@navigation': './src/navigation',
          '@types': './src/types',
          '@components': './src/components',
          '@utils': './src/utils',
          '@assets': './src/assets',
          '@constants': './src/constants',
        },
      },
    ],
  ],
};
```

### 2. TypeScript Configuration (`tsconfig.json`)
```json
{
  "extends": "@react-native/typescript-config",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@screens/*": ["src/screens/*"],
      "@navigation/*": ["src/navigation/*"],
      "@types/*": ["src/types/*"],
      "@components/*": ["src/components/*"],
      "@utils/*": ["src/utils/*"],
      "@assets/*": ["src/assets/*"],
      "@constants/*": ["src/constants/*"]
    }
  }
}
```

### 3. Metro Configuration (`metro.config.js`)
```javascript
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');

const config = {
  resolver: {
    alias: {
      '@screens': path.resolve(__dirname, 'src/screens'),
      '@navigation': path.resolve(__dirname, 'src/navigation'),
      '@types': path.resolve(__dirname, 'src/types'),
      '@components': path.resolve(__dirname, 'src/components'),
      '@utils': path.resolve(__dirname, 'src/utils'),
      '@assets': path.resolve(__dirname, 'src/assets'),
      '@constants': path.resolve(__dirname, 'src/constants'),
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
```

## Benefits

1. **Cleaner Imports**: No more `../../../` relative paths
2. **Better Maintainability**: Moving files doesn't break imports
3. **IDE Support**: Better autocomplete and navigation
4. **Consistency**: Standardized import patterns across the project
5. **Type Safety**: Full TypeScript support with proper path resolution

## Dependencies

- `babel-plugin-module-resolver` - Babel plugin for module resolution

## Notes

- After adding new aliases, restart the Metro bundler
- Make sure all three configuration files are updated when adding new aliases
- Use index files in directories for cleaner imports (e.g., `@components` instead of `@components/Button`) 