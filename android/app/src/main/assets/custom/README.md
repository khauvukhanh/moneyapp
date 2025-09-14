# Custom Fonts Setup

This directory contains the custom DMSans font files for the Money App.

## Font Files Required

Place the following DMSans font files in this directory:

### Regular Weights
- `DMSans-Regular.ttf`
- `DMSans-Medium.ttf`
- `DMSans-SemiBold.ttf`
- `DMSans-Bold.ttf`

### Italic Weights
- `DMSans-Italic.ttf`
- `DMSans-MediumItalic.ttf`
- `DMSans-SemiBoldItalic.ttf`
- `DMSans-BoldItalic.ttf`

## Setup Instructions

1. **Copy Font Files**: Copy all DMSans font files from your `@DM_Sans/` folder to this `assets/fonts/` directory.

2. **Link Fonts**: Run the following command to link the fonts to your React Native project:
   ```bash
   npx react-native-asset
   ```

3. **iOS Setup**: For iOS, the fonts will be automatically added to the Xcode project. You may need to:
   - Open `ios/moneyapp.xcworkspace` in Xcode
   - Verify fonts are added to the project
   - Clean and rebuild the project

4. **Android Setup**: For Android, the fonts will be automatically added to the `android/app/src/main/assets/fonts/` directory.

5. **Restart Metro**: After linking fonts, restart the Metro bundler:
   ```bash
   npx react-native start --reset-cache
   ```

## Usage

Import the font constants in your components:

```typescript
import { Fonts, Typography } from '@constants/fonts';

// Use in StyleSheet
const styles = StyleSheet.create({
  title: {
    ...Typography.h1,
    color: '#000',
  },
  body: {
    ...Typography.body,
    color: '#666',
  },
});
```

## Font Weights

- **Regular**: 400
- **Medium**: 500
- **SemiBold**: 600
- **Bold**: 700

## Notes

- Make sure font file names match exactly as listed above
- Font files should be in TTF format
- After adding new fonts, always run `npx react-native-asset` and restart Metro
