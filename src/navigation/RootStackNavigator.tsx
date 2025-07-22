import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

import HomeScreen from '@screens/HomeScreen';
import TransactionsScreen from '@screens/TransactionsScreen';
import AddTransactionScreen from '@screens/AddTransactionScreen';
import SettingsScreen from '@screens/SettingsScreen';
import { RootStackParamList } from '@typings/navigation';

const Stack = createStackNavigator<RootStackParamList>();

const RootStackNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: '#f5f5f5' },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{
            title: 'Money App',
          }}
        />
        <Stack.Screen 
          name="Transactions" 
          component={TransactionsScreen}
          options={{
            title: 'Transactions',
          }}
        />
        <Stack.Screen 
          name="AddTransaction" 
          component={AddTransactionScreen}
          options={{
            title: 'Add Transaction',
          }}
        />
        <Stack.Screen 
          name="Settings" 
          component={SettingsScreen}
          options={{
            title: 'Settings',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootStackNavigator; 