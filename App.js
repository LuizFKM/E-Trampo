import { PaperProvider } from 'react-native-paper'
import { NavigationContainer } from '@react-navigation/native';
import TabsNavigator from './src/components/TabsNavigator';
import PageCadastro from './src/pages/PageCadastro';
import LoginStackNavigator from './src/components/LoginStackNavigator';
import StackNavigator from './src/components/StackNavigator';
import { useState } from 'react';
import DrawerNavigator from './src/components/DrawerNavigator';
import store from './store';
import { Provider } from 'react-redux';
import Main from './main';

export default function App() {


  return (
    <Provider store={store}>
      <Main />
    </Provider>
  )
}