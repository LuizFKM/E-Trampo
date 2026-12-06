import { StyleSheet, View } from "react-native";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from "@react-navigation/drawer";
import { Avatar, Divider, Text } from "react-native-paper";
import { MaterialIcons } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import TabsNavigator from "./TabsNavigator";

const Drawer = createDrawerNavigator();

function DrawerContent(props) {
  const funcionario = useSelector(
    (state) => state.funcionarioLogado?.funcionarioLogado
  );

  const nome = funcionario?.nome || "Funcionário";
  const email = funcionario?.email || "";
  const fotoUrl = funcionario?.fotoUrl || funcionario?.foto || null;

  return (
    <View style={styles.container}>
      <DrawerContentScrollView {...props}>
        {/* Cabeçalho do Perfil no topo do Drawer */}
        <View style={styles.perfilHeader}>
          {fotoUrl ? (
            <Avatar.Image size={54} source={{ uri: fotoUrl }} />
          ) : (
            <Avatar.Icon
              size={54}
              icon="account"
              color="#FFFFFF"
              style={styles.avatarFallback}
            />
          )}

          <View style={styles.perfilInfo}>
            <Text style={styles.nomeTexto} numberOfLines={1}>
              {nome}
            </Text>
            {email ? (
              <Text style={styles.emailTexto} numberOfLines={1}>
                {email}
              </Text>
            ) : null}
          </View>
        </View>

        <Divider style={styles.divider} />

        {/* Itens de navegação do Drawer */}
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      {/* Rodapé fixo com botão de Sair */}
      <View style={styles.footer}>
        <Divider style={styles.divider} />
        <DrawerItem
          label="Sair"
          labelStyle={styles.sairLabel}
          icon={() => <MaterialIcons name="logout" size={22} color="#B3261E" />}
          onPress={() => props.deslogar?.()}
        />
      </View>
    </View>
  );
}

function DrawerNavigator({ deslogar }) {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#F5F3EE" },
        headerTintColor: "#16251E",
        drawerActiveTintColor: "#1D6B4E",
        drawerActiveBackgroundColor: "#E3EFE9",
        drawerInactiveTintColor: "#55655D",
        drawerStyle: { backgroundColor: "#F8F7F4" },
      }}
      drawerContent={(navProps) => (
        <DrawerContent {...navProps} deslogar={deslogar} />
      )}
    >
      <Drawer.Screen name="E-Trampo" component={TabsNavigator} />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F7F4",
  },
  perfilHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 18,
    gap: 12,
  },
  avatarFallback: {
    backgroundColor: "#1D6B4E",
  },
  perfilInfo: {
    flex: 1,
  },
  nomeTexto: {
    fontSize: 16,
    fontWeight: "700",
    color: "#16251E",
  },
  emailTexto: {
    fontSize: 12,
    color: "#6E7772",
    marginTop: 2,
  },
  divider: {
    backgroundColor: "#E5E2DA",
    marginBottom: 8,
  },
  footer: {
    paddingBottom: 16,
  },
  sairLabel: {
    color: "#B3261E",
    fontWeight: "600",
  },
});

export default DrawerNavigator;