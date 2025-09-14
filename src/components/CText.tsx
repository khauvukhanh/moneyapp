import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { Typography } from '@constants/fonts';

export type TypographyVariant = 
  // Display Headers
  | 'displayLarge' | 'displayMedium' | 'displaySmall'
  // Headers
  | 'headlineLarge' | 'headlineMedium' | 'headlineSmall'
  // Titles
  | 'titleLarge' | 'titleMedium' | 'titleSmall'
  // Body text
  | 'bodyLarge' | 'bodyMedium' | 'bodySmall'
  // Labels
  | 'labelLarge' | 'labelMedium' | 'labelSmall'
  // Captions
  | 'caption'
  // Buttons
  | 'buttonLarge' | 'buttonMedium' | 'buttonSmall'
  // Financial specific
  | 'currencyLarge' | 'currencyMedium' | 'currencySmall'
  // Overline
  | 'overline';

interface CTextProps extends TextProps {
  variant?: TypographyVariant;
  children: React.ReactNode;
}

const CText: React.FC<CTextProps> = ({ 
  variant = 'bodyMedium', 
  style, 
  children, 
  ...props 
}) => {
  const typographyStyle = Typography[variant];
  
  return (
    <Text 
      style={[typographyStyle, style]} 
      {...props}
    >
      {children}
    </Text>
  );
};

export default CText;
