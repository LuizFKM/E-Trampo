import { createNativeStackNavigator } from "@react-navigation/native-stack";
import PageHome from "../pages/PageHome";
import PageCadastro from "../pages/PageCadastro";
import TabsNavigator from "./TabsNavigator";
import PageLogin from "../pages/PageLogin";
import StackNavigator from "./StackNavigator";

const Stack = createNativeStackNavigator();

function LoginStackNavigator(){
    return(
        <Stack.Navigator initialRouneName="Login" screenOptions={{headerShown: false}}>
            <Stack.Screen name="Login" component={PageLogin}  />
            <Stack.Screen name="Cadastro" component={PageCadastro}  />
            <Stack.Screen name="Home" component={StackNavigator} />
        </Stack.Navigator>
    )
}

export default LoginStackNavigator;