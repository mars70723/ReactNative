import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';




import { createStackNavigator } from '@react-navigation/stack';
import{NavigationCotainer} from '@react-navigation/native'
import MainScreen from './screens/MainScreen';
import ButtonScreen from './components/ButtonScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <ButtonScreen></ButtonScreen>
  );
}

