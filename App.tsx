import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Introscreen  from './src/screens/Introscreen';
import SignInScreen from './src/screens/auth/SignInScreen';

export default function App() {
  return (
  
         <Introscreen />
//<SignInScreen />
  
  );
}

const styles = StyleSheet.create({});
