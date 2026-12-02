import { createNativeStackNavigator } from "@react-navigation/native-stack";
import PageHome from "../pages/PageHome";
import PageCadastro from "../pages/PageCadastro";
import TabsNavigator from "./TabsNavigator";

const Stack = createNativeStackNavigator();

function LoginStackNavigator(){
    return(
        <Stack.Navigator initialRouneName="Home" screenOptions={{headerShown: false}}>
            <Stack.Screen name="Home" component={TabsNavigator}  />
        </Stack.Navigator>
    )
}

export default LoginStackNavigator;