import { useState } from "react";
import { Alert, StyleSheet, TouchableOpacity, View } from "react-native";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from "@react-navigation/drawer";
import { ActivityIndicator, Avatar, Divider, Text } from "react-native-paper";
import { MaterialIcons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import {
  launchCameraAsync,
  requestCameraPermissionsAsync,
} from "expo-image-picker";
import TabsNavigator from "./TabsNavigator";
import useAuthService from "../services/cadastroService";
import { fileUpload } from "../utils/supabase-init";
import { setFuncionarioLogado } from "../slices/funcionarioLogadoSlice";
import Funcionario from "../models/Funcionario";

const Drawer = createDrawerNavigator();

function DrawerContent(props) {
  const funcionarioDados = useSelector(
    (state) => state.funcionarioLogado?.funcionarioLogado
  );
  const [carregando, setCarregando] = useState(false);

  const { atualizarPerfil } = useAuthService();
  const dispatch = useDispatch();

  const nome = funcionarioDados?.nome || "Funcionário";
  const email = funcionarioDados?.email || "";
  const fotoUrl = funcionarioDados?.urlImagem || null;

  async function handleImageUpload() {
    const { granted } = await requestCameraPermissionsAsync();
    if (!granted) {
      return Alert.alert(
        "Permissão Negada",
        "Você precisa liberar a câmera para alterar a sua foto de perfil."
      );
    }

    try {
      setCarregando(true);
      const opcoes = {
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
        base64: true,
      };

      const result = await launchCameraAsync(opcoes);

      if (!result.canceled) {
        const image = result.assets[0];
        const arquivoUpload = {
          uri: image.uri,
          mimeType: image.mimeType,
          base64: image.base64,
        };

        const url = await fileUpload(arquivoUpload, funcionarioDados.id);
        const novoFuncionario = new Funcionario({
          ...funcionarioDados,
          urlImagem: url,
        });

        const funcionarioAtualizado = await atualizarPerfil(novoFuncionario);

        dispatch(
          setFuncionarioLogado({
            id: funcionarioAtualizado.getId(),
            ...funcionarioAtualizado.toFirestore(),
          })
        );
      }
    } catch (err) {
      console.error("Erro ao atualizar foto de perfil:", err);
      Alert.alert("Erro", "Não foi possível alterar a imagem de perfil.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <View style={styles.container}>
      <DrawerContentScrollView {...props}>
        {/* Cabeçalho do Perfil no topo do Drawer */}
        <View style={styles.perfilHeader}>
          <TouchableOpacity
            onPress={handleImageUpload}
            disabled={carregando || !funcionarioDados}
            activeOpacity={0.7}
          >
            {carregando ? (
              <View style={styles.loaderAvatar}>
                <ActivityIndicator animating={true} size="small" color="#1D6B4E" />
              </View>
            ) : fotoUrl ? (
              <Avatar.Image size={54} source={{ uri: fotoUrl }} />
            ) : (
              <Avatar.Icon
                size={54}
                icon="camera-plus"
                color="#FFFFFF"
                style={styles.avatarFallback}
              />
            )}
          </TouchableOpacity>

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
  loaderAvatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#E3EFE9",
    alignItems: "center",
    justifyContent: "center",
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