import { useEffect, useState } from "react";
import NiveisBemEstar from "../components/NiveisBemEstar";
import { ActivityIndicator, Button, Text } from "react-native-paper";
import { Alert, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import useBemEstarService from "../services/bemEstarService";
import Funcionario from "../models/Funcionario";
import Jornada, { Turno, TipoEscala } from "../models/Jornada";

const funcionarioMock = new Funcionario({
    id: "func_teste_01",
    nome: "João Silva",
    jornada: new Jornada({
        turno: Turno.Diurno,
        tipoEscala: TipoEscala.QuarentaSemanais,
        horasDiarias: 8,
        horarioEntrada: "18:00",
        horarioSaida: "23:00",
    }),
});

function PageBemEstar() {
    const [funcionario] = useState(funcionarioMock)
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false)
    const [jaRegistradoHoje, setJaRegistradoHoje] = useState(false);
    
    
    const [disposicao, setDisposicao] = useState(null);
    const [estresse, setEstresse] = useState(null);
    const [humor, setHumor] = useState(null);

    const { registrarBemEstar, buscarBemEstarDeHoje } = useBemEstarService();

    useEffect(() => {
    async function verificarCheckInHoje() {
      setCarregando(true);
      try {
        const registroHoje = await buscarBemEstarDeHoje(funcionario.getId());

        if (registroHoje) {
          setHumor(registroHoje.getNivelHumor());
          setDisposicao(registroHoje.getNivelDisposicao());
          setEstresse(registroHoje.getNivelEstresse());
          setJaRegistradoHoje(true);
        }
      } catch (error) {
        console.error("Erro ao buscar bem-estar de hoje:", error);
      } finally {
        setCarregando(false);
      }
    }

    verificarCheckInHoje();
  }, []);


    async function handleRegistrarBemEstar() {
        if (!humor || !estresse || !disposicao) {
            Alert.alert("Marque todas as caixas")
            return;
        }

        setSalvando(true);

        try {
            if (jaRegistradoHoje) {
      Alert.alert("Aviso", "Bem-estar já registrado no dia de hoje!");
      return;
    }

            const agora = new Date();

            const registroDeBemEstar = await registrarBemEstar(
                funcionario,
                agora,
                humor,
                estresse,
                disposicao
            );


            setJaRegistradoHoje(true);
            Alert.alert("Bem estar registrado com sucesso")
        } catch (error) {
            console.log(error)
            Alert.alert("Erro ao registrar bem estar")
        } finally {
            setSalvando(false);
        }

    }

    if (carregando) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2d684c" />
      </SafeAreaView>
    );
  }


    return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Check-in de hoje</Text>

      {jaRegistradoHoje && (
        <View style={styles.avisoContainer}>
          <Text style={styles.avisoTexto}>
            Você já realizou o seu check-in de bem-estar hoje.
          </Text>
        </View>
      )}

      {/* pointerEvents="none" impede alterar os botões caso já tenha registrado hoje */}
      <View
        pointerEvents={jaRegistradoHoje ? "none" : "auto"}
        style={jaRegistradoHoje && styles.formularioBloqueado}
      >
        <NiveisBemEstar
          title="Nível Humor"
          valorSelecionado={humor}
          onSelecionar={setHumor}
        />
        <NiveisBemEstar
          title="Nível Disposição"
          valorSelecionado={disposicao}
          onSelecionar={setDisposicao}
        />
        <NiveisBemEstar
          title="Nível Estresse"
          valorSelecionado={estresse}
          onSelecionar={setEstresse}
        />
      </View>

      <Button
        mode="contained"
        onPress={handleRegistrarBemEstar}
        loading={salvando}
        disabled={
          jaRegistradoHoje || !humor || !disposicao || !estresse || salvando
        }
        style={styles.button}
      >
        {jaRegistradoHoje ? "Check-in Concluído" : "Registrar"}
      </Button>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    padding: 16,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#16251E",
  },
  avisoContainer: {
    backgroundColor: "#E3EFE9",
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
  },
  avisoTexto: {
    color: "#1D6B4E",
    fontWeight: "600",
    fontSize: 14,
  },
  formularioBloqueado: {
    opacity: 0.75,
  },
  button: {
    marginTop: 24,
    backgroundColor: "#2d684c",
  },
});

export default PageBemEstar;