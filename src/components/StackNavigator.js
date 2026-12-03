import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TabsNavigator from "./TabsNavigator";

const Stack = createNativeStackNavigator()

function StackNavigator() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: true
            }}
        >
            <Stack.Screen name="E-Trampo" component={TabsNavigator} />
        </Stack.Navigator>
    )

}

export default StackNavigator;
