import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import StackNavigator from './src/srcreens/StackNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <StackNavigator />
    </NavigationContainer>
  );
}