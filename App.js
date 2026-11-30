import { PaperProvider } from 'react-native-paper'
import { NavigationContainer } from '@react-navigation/native';
import TabsNavigator from './src/components/TabsNavigator';

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <TabsNavigator />
      </NavigationContainer>
    </PaperProvider>
  )
}