# Navigation Setup

This directory contains the navigation configuration for the Money App.

## Structure

- `RootStackNavigator.tsx` - Main stack navigator that wraps all screens
- `../types/navigation.ts` - TypeScript types for navigation
- `../screens/` - All screen components

## Screens

1. **HomeScreen** - Main dashboard with balance and quick actions
2. **TransactionsScreen** - List of all transactions
3. **AddTransactionScreen** - Form to add new transactions
4. **SettingsScreen** - App settings and preferences

## Navigation Flow

```
HomeScreen
├── TransactionsScreen
├── AddTransactionScreen
└── SettingsScreen
```

## Usage

To navigate between screens, use the navigation prop:

```typescript
// Navigate to a screen
navigation.navigate('Transactions');

// Go back
navigation.goBack();
```

## Dependencies

- `@react-navigation/native` - Core navigation library
- `@react-navigation/stack` - Stack navigator
- `react-native-screens` - Native screen components
- `react-native-safe-area-context` - Safe area handling
- `react-native-gesture-handler` - Gesture handling for navigation

## Setup

The navigation is automatically set up in `App.tsx` and includes:

- TypeScript support with proper typing
- Custom headers for each screen
- Consistent styling across the app
- Proper back navigation handling 