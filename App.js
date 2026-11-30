import {PaperProvider} from 'react-native-paper'
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import {PageRegistroDePonto} from './src/pages/PageRegistroDePonto'

export default function App(){
  return (
    <PaperProvider>
        <PageRegistroDePonto/>
    </PaperProvider>
  )
}