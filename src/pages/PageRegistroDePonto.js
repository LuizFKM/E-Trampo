import { useEffect, useState } from "react";
import { View, Alert, StyleSheet } from "react-native";
import { Button } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from "expo-location";
import LocalizacaoMapa from "../components/LocalizacaoMapa";

function PageRegistroDePonto() {
  const [localizacao, setLocalizacao] = useState(null);
  const [carregando, setCarregando] = useState(true);

  async function obterLocalizacao() {
    setCarregando(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permissão negada", "Ative o GPS para registrar o ponto.");
        return;
      }

      const posicao = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setLocalizacao({
        latitude: posicao.coords.latitude,
        longitude: posicao.coords.longitude,
        latitudeDelta: 0.005, // Zoom um pouco mais próximo para ponto
        longitudeDelta: 0.005,
      });
    } catch (e) {
      console.error(e);
      Alert.alert("Erro", "Não foi possível obter sua localização.");
    } finally {
      setCarregando(false);
    }
  }

  function handleRegistrarPonto() {
    if (!localizacao) return;
    // Lógica de envio para API aqui
    console.log("Ponto registrado em:", localizacao);
  }

  useEffect(() => {
    obterLocalizacao();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <LocalizacaoMapa localizacao={localizacao} />
        
        <View style={styles.footer}>
          <Button
            mode="contained"
            onPress={handleRegistrarPonto}
            disabled={!localizacao || carregando}
          >
            Registrar Ponto
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  footer: {
    padding: 16,
    backgroundColor: "#fff",
  },
});

export default PageRegistroDePonto;