import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import MainScreen from './screens/MainScreen';
import MARScreen from './screens/MARScreen';
import ListScreen from './screens/ListScreen';
import SecondScreen from './components/SecondScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Main">

        <Stack.Screen
          name="Main"
          component={MainScreen}
        />

        <Stack.Screen
          name="Mars"
          component={MARScreen}
        />
        <Stack.Screen
          name="List"
          component={ListScreen}
        />

         <Stack.Screen
          name="Second"
          component={SecondScreen}
        />


      </Stack.Navigator>
    </NavigationContainer>
  );
}