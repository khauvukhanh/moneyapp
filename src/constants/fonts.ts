export const Fonts = {
  // DM Sans font family
  dmSans: {
    regular: 'DMSans-Regular',
    medium: 'DMSans-Medium',
    semiBold: 'DMSans-SemiBold',
    bold: 'DMSans-Bold',
    italic: 'DMSans-Italic',
    mediumItalic: 'DMSans-MediumItalic',
    semiBoldItalic: 'DMSans-SemiBoldItalic',
    boldItalic: 'DMSans-BoldItalic',
  },
  // Fallback system fonts
  system: {
    regular: 'System',
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
  },
} as const;

export const Typography = {
  // Display Headers - Large prominent text
  displayLarge: {
    fontFamily: Fonts.dmSans.bold,
    fontSize: 40,
    lineHeight: 48,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
  },
  displayMedium: {
    fontFamily: Fonts.dmSans.bold,
    fontSize: 36,
    lineHeight: 44,
    fontWeight: '700' as const,
    letterSpacing: -0.25,
  },
  displaySmall: {
    fontFamily: Fonts.dmSans.bold,
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '700' as const,
    letterSpacing: -0.25,
  },

  // Headers - Section titles
  headlineLarge: {
    fontFamily: Fonts.dmSans.bold,
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '700' as const,
  },
  headlineMedium: {
    fontFamily: Fonts.dmSans.semiBold,
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '600' as const,
  },
  headlineSmall: {
    fontFamily: Fonts.dmSans.semiBold,
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600' as const,
  },

  // Titles - Card and component titles
  titleLarge: {
    fontFamily: Fonts.dmSans.semiBold,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600' as const,
  },
  titleMedium: {
    fontFamily: Fonts.dmSans.medium,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500' as const,
  },
  titleSmall: {
    fontFamily: Fonts.dmSans.medium,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500' as const,
  },

  // Body text - Main content
  bodyLarge: {
    fontFamily: Fonts.dmSans.regular,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400' as const,
  },
  bodyMedium: {
    fontFamily: Fonts.dmSans.regular,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400' as const,
  },
  bodySmall: {
    fontFamily: Fonts.dmSans.regular,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '400' as const,
  },

  // Labels - Form labels and UI elements
  labelLarge: {
    fontFamily: Fonts.dmSans.medium,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500' as const,
  },
  labelMedium: {
    fontFamily: Fonts.dmSans.medium,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500' as const,
  },
  labelSmall: {
    fontFamily: Fonts.dmSans.medium,
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '500' as const,
  },

  // Captions - Small descriptive text
  caption: {
    fontFamily: Fonts.dmSans.regular,
    fontSize: 10,
    lineHeight: 14,
    fontWeight: '400' as const,
  },

  // Buttons - Interactive elements
  buttonLarge: {
    fontFamily: Fonts.dmSans.semiBold,
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '600' as const,
  },
  buttonMedium: {
    fontFamily: Fonts.dmSans.medium,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '500' as const,
  },
  buttonSmall: {
    fontFamily: Fonts.dmSans.medium,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500' as const,
  },

  // Financial specific - Currency and numbers
  currencyLarge: {
    fontFamily: Fonts.dmSans.bold,
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
  },
  currencyMedium: {
    fontFamily: Fonts.dmSans.semiBold,
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '600' as const,
    letterSpacing: -0.25,
  },
  currencySmall: {
    fontFamily: Fonts.dmSans.medium,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '500' as const,
  },

  // Overline - Small caps style
  overline: {
    fontFamily: Fonts.dmSans.medium,
    fontSize: 10,
    lineHeight: 16,
    fontWeight: '500' as const,
    letterSpacing: 1.5,
    textTransform: 'uppercase' as const,
  },
} as const;

export default Fonts;
