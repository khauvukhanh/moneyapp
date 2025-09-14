import React from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { RootStackNavigationProp } from '../types/navigation';
import Button from '@components/Button';
import CText from '@components/CText';
import { formatCurrency } from '@utils/currency';

interface HomeScreenProps {
  navigation: RootStackNavigationProp;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <CText variant="headlineLarge" style={styles.title}>Money App</CText>
        <CText variant="bodyLarge" style={styles.subtitle}>Welcome to your financial dashboard</CText>
      </View>
      
      <View style={styles.balanceContainer}>
        <CText variant="labelLarge" style={styles.balanceLabel}>Current Balance</CText>
        <CText variant="currencyLarge" style={styles.balanceAmount}>{formatCurrency(2450.00)}</CText>
      </View>
      
      <View style={styles.actionsContainer}>
        <Button 
          title="View Transactions"
          onPress={() => navigation.navigate('Transactions')}
        />
        
        <Button 
          title="Add Transaction"
          onPress={() => navigation.navigate('AddTransaction')}
        />
        
        <Button 
          title="Settings"
          onPress={() => navigation.navigate('Settings')}
          variant="secondary"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#007AFF',
    alignItems: 'center',
  },
  title: {
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    color: 'white',
    opacity: 0.8,
  },
  balanceContainer: {
    backgroundColor: 'white',
    margin: 20,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  balanceLabel: {
    color: '#666',
    marginBottom: 8,
  },
  balanceAmount: {
    color: '#007AFF',
  },
  actionsContainer: {
    flex: 1,
    padding: 20,
  },
});

export default HomeScreen; 