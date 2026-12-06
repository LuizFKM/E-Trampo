import { useEffect, useState } from "react";
import { View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { NavigationContainer } from "@react-navigation/native";
import { ActivityIndicator, PaperProvider } from "react-native-paper";
import { auth } from "./src/utils/firebase-init";
import useAuthService from "./src/services/cadastroService";
import {
  removerFuncionarioLogado,
  setFuncionarioLogado,
} from "./src/slices/funcionarioLogadoSlice";
import DrawerNavigator from "./src/components/DrawerNavigator";
import LoginStackNavigator from "./src/components/LoginStackNavigator";

function Main() {
  const dispatch = useDispatch();
  const funcionarioLogado = useSelector(
    (state) => state.funcionarioLogado?.funcionarioLogado
  );
  const [verificandoSessao, setVerificandoSessao] = useState(true);
  const { buscarFuncionario } = useAuthService();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      try {
        if (user && user.emailVerified) {
          const funcionarioBusca = await buscarFuncionario(user.uid);

          if (funcionarioBusca) {
            dispatch(
              setFuncionarioLogado({
                id: funcionarioBusca.getId(),
                jornada: funcionarioBusca.getJornada().toFirestore(),
                ...funcionarioBusca.toFirestore(),
              })
            );
          } else {
            alert("Dados não localizados no banco. Tente novamente mais tarde.");
            dispatch(removerFuncionarioLogado());
          }
        } else {
          dispatch(removerFuncionarioLogado());
        }
      } catch (error) {
        console.error("Erro ao verificar sessão:", error);
        dispatch(removerFuncionarioLogado());
      } finally {
        setVerificandoSessao(false);
      }
    });

    return () => unsubscribe();
  }, []);

  async function deslogar() {
    try {
      await signOut(auth);
      dispatch(removerFuncionarioLogado());
    } catch (err) {
      alert("Erro ao deslogar.");
    }
  }

  if (verificandoSessao) {
    return (
      <PaperProvider>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#F5F3EE",
          }}
        >
          <ActivityIndicator size="large" color="#1D6B4E" />
        </View>
      </PaperProvider>
    );
  }

  return (
    <NavigationContainer>
      <PaperProvider>
        {funcionarioLogado ? (
          <DrawerNavigator deslogar={deslogar} />
        ) : (
          <LoginStackNavigator />
        )}
      </PaperProvider>
    </NavigationContainer>
  );
}

export default Main;