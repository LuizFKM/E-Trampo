import { PaperProvider } from 'react-native-paper'
import { NavigationContainer } from '@react-navigation/native';
import TabsNavigator from './src/components/TabsNavigator';
import PageCadastro from './src/pages/PageCadastro';
import LoginStackNavigator from './src/components/LoginStackNavigator';
import StackNavigator from './src/components/StackNavigator';
import { useState } from 'react';
import DrawerNavigator from './src/components/DrawerNavigator';

export default function App() {
  const [usuarioLogado, setUusuarioLogado] = useState(false);


  return (
    <PaperProvider>
      <NavigationContainer>
        {usuarioLogado ? <DrawerNavigator /> : <LoginStackNavigator />}
      </NavigationContainer>
    </PaperProvider>
  )
}