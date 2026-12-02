import { PaperProvider } from 'react-native-paper'
import { NavigationContainer } from '@react-navigation/native';
import TabsNavigator from './src/components/TabsNavigator';
import PageCadastro from './src/pages/PageCadastro';
import LoginStackNavigator from './src/components/LoginStackNavigator';
import StackNavigator from './src/components/StackNavigator';

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <StackNavigator />
      </NavigationContainer>
    </PaperProvider>
  )
}