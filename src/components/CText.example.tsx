import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import CText from './CText';
import { Colors } from '@constants/colors';

/**
 * CText Component Examples - Trackfinz UI Kit Style
 * 
 * CText is a custom Text component that automatically applies DMSans font
 * and provides comprehensive typography system based on modern design patterns.
 */

const CTextExample: React.FC = () => {
  return (
    <ScrollView style={styles.container}>
      {/* Display Headers */}
      <View style={styles.section}>
        <CText variant="overline" style={styles.sectionTitle}>DISPLAY HEADERS</CText>
        
        <CText variant="displayLarge">Display Large</CText>
        <CText variant="displayMedium">Display Medium</CText>
        <CText variant="displaySmall">Display Small</CText>
      </View>

      {/* Headlines */}
      <View style={styles.section}>
        <CText variant="overline" style={styles.sectionTitle}>HEADLINES</CText>
        
        <CText variant="headlineLarge">Headline Large</CText>
        <CText variant="headlineMedium">Headline Medium</CText>
        <CText variant="headlineSmall">Headline Small</CText>
      </View>

      {/* Titles */}
      <View style={styles.section}>
        <CText variant="overline" style={styles.sectionTitle}>TITLES</CText>
        
        <CText variant="titleLarge">Title Large</CText>
        <CText variant="titleMedium">Title Medium</CText>
        <CText variant="titleSmall">Title Small</CText>
      </View>

      {/* Body Text */}
      <View style={styles.section}>
        <CText variant="overline" style={styles.sectionTitle}>BODY TEXT</CText>
        
        <CText variant="bodyLarge">Body Large - Main content text</CText>
        <CText variant="bodyMedium">Body Medium - Standard content text</CText>
        <CText variant="bodySmall">Body Small - Secondary content text</CText>
      </View>

      {/* Labels */}
      <View style={styles.section}>
        <CText variant="overline" style={styles.sectionTitle}>LABELS</CText>
        
        <CText variant="labelLarge">Label Large</CText>
        <CText variant="labelMedium">Label Medium</CText>
        <CText variant="labelSmall">Label Small</CText>
        <CText variant="caption">Caption text</CText>
      </View>

      {/* Buttons */}
      <View style={styles.section}>
        <CText variant="overline" style={styles.sectionTitle}>BUTTONS</CText>
        
        <CText variant="buttonLarge">Button Large</CText>
        <CText variant="buttonMedium">Button Medium</CText>
        <CText variant="buttonSmall">Button Small</CText>
      </View>

      {/* Financial Specific */}
      <View style={styles.section}>
        <CText variant="overline" style={styles.sectionTitle}>FINANCIAL</CText>
        
        <CText variant="currencyLarge" style={styles.currencyText}>$12,450.00</CText>
        <CText variant="currencyMedium" style={styles.currencyText}>$1,250.50</CText>
        <CText variant="currencySmall" style={styles.currencyText}>$99.99</CText>
      </View>

      {/* Custom Styling Examples */}
      <View style={styles.section}>
        <CText variant="overline" style={styles.sectionTitle}>CUSTOM STYLING</CText>
        
        <CText variant="bodyMedium" style={styles.customText}>
          Custom styled text with DMSans font
        </CText>
        
        <CText variant="headlineMedium" style={[styles.customText, { color: Colors.primary }]}>
          Colored heading with DMSans
        </CText>

        <CText variant="currencyLarge" style={[styles.customText, { color: Colors.success }]}>
          $2,450.00
        </CText>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    color: Colors.primary,
    marginBottom: 16,
  },
  customText: {
    marginVertical: 8,
    padding: 12,
    backgroundColor: Colors.gray[100],
    borderRadius: 8,
  },
  currencyText: {
    color: Colors.success,
    marginVertical: 4,
  },
});

export default CTextExample;
