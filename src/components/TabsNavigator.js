import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from "@expo/vector-icons";
import PageHome from '../pages/PageHome';
import PageRegistroDePonto from '../pages/PageRegistroDePonto';

const Tabs = createBottomTabNavigator();

function TabsNavigator() {
    return (
        <Tabs.Navigator>
            <Tabs.Screen name="E-Trampo" component={PageHome} options={{ tabBarIcon: () => <Ionicons name="home-outline" size={24} color="black" /> }} />
            <Tabs.Screen name="Ponto" component={PageRegistroDePonto} options={{ tabBarIcon: () => <Ionicons name="time-outline" size={24} color="black" /> }} />
        </Tabs.Navigator>
    )
}

export default TabsNavigator;