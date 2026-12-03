import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from "@react-navigation/drawer";
import StackNavigator from "./StackNavigator";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import TabsNavigator from "./TabsNavigator";


const Drawer = createDrawerNavigator();

function DrawerNavigator(drawerProps) {

    function DrawerContent(props) {
        return (
            <DrawerContentScrollView {...props}>
                <DrawerItemList {...props} />
                <DrawerItem
                    label="Sair"
                    icon={() => <MaterialIcons name="logout" size={24} color="red" />}
                    onPress={() => props.deslogar()}
                />
            </DrawerContentScrollView>
        )
    }

    return (
        <Drawer.Navigator drawerContent={(navProps) => <DrawerContent {...navProps} deslogar={() => console.log("Deslogar")} />}>
            <Drawer.Screen name="E-Trampo" component={TabsNavigator} />
        </Drawer.Navigator>
)
}

export default DrawerNavigator;