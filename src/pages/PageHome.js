import { useCallback, useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { ActivityIndicator, Surface, Text } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import Historicos from "../components/Historicos";
import useRegistroPontoService from "../services/registroPontoService";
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
    horariosPrevistos: ["08:00", "12:00", "13:00", "17:00"],
  }),
});

const LABELS_NIVEL = {
  1: "Muito Baixo",
  2: "Baixo",
  3: "Médio",
  4: "Alto",
  5: "Muito Alto",
};

function PageHome() {
  const [agora, setAgora] = useState(new Date());
  const [carregando, setCarregando] = useState(true);
  const [itensPontoOntem, setItensPontoOntem] = useState([]);
  const [itensBemEstarOntem, setItensBemEstarOntem] = useState([]);

  const { buscarPontoDeOntem } = useRegistroPontoService();
  const { buscarPontoDeHoje} = useRegistroPontoService();
  const { buscarBemEstarDeOntem } = useBemEstarService();
  const { buscarBemEstarDeHoje } = useBemEstarService();

  // Atualiza o relógio a cada segundo
  useEffect(() => {
    const timer = setInterval(() => {
      setAgora(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Recarrega os históricos sempre que a Home entrar em foco
  useFocusEffect(
    useCallback(() => {
      async function carregarHistoricos() {
        setCarregando(true);
        try {
          const [pontoOntem, bemEstarOntem] = await Promise.all([
            buscarPontoDeHoje(funcionarioMock.getId()),
            buscarBemEstarDeHoje(funcionarioMock.getId()),
          ]);

          console.log("Ponto retornado:", pontoOntem);
          console.log("Batidas do ponto:", pontoOntem?.getBatidas());
          console.log("Bem-estar retornado:", bemEstarOntem);

          if (pontoOntem) {
            const formatados = pontoOntem.getBatidas().map((batida, idx) => ({
              id: idx,
              icone: "clock-outline",
              titulo: batida.tipo,
              subtitulo: batida.status,
              valorDireita: batida.dataHora.toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit",
              }),
              destaqueCor: batida.status !== "Normal" ? "alerta" : "normal",
            }));
            setItensPontoOntem(formatados);
          } else {
            setItensPontoOntem([]);
          }

          if (bemEstarOntem) {
            setItensBemEstarOntem([
              {
                id: "humor",
                icone: "emoticon-outline",
                titulo: "Humor",
                subtitulo: LABELS_NIVEL[bemEstarOntem.getNivelHumor()] ?? "",
                valorDireita: `${bemEstarOntem.getNivelHumor()}/5`,
                destaqueCor: bemEstarOntem.getNivelHumor() <= 2 ? "alerta" : "normal",
              },
              {
                id: "disposicao",
                icone: "lightning-bolt-outline",
                titulo: "Disposição",
                subtitulo: LABELS_NIVEL[bemEstarOntem.getNivelDisposicao()] ?? "",
                valorDireita: `${bemEstarOntem.getNivelDisposicao()}/5`,
                destaqueCor: bemEstarOntem.getNivelDisposicao() <= 2 ? "alerta" : "normal",
              },
              {
                id: "estresse",
                icone: "brain",
                titulo: "Estresse",
                subtitulo: LABELS_NIVEL[bemEstarOntem.getNivelEstresse()] ?? "",
                valorDireita: `${bemEstarOntem.getNivelEstresse()}/5`,
                destaqueCor: bemEstarOntem.getNivelEstresse() >= 4 ? "alerta" : "normal",
              },
            ]);
          } else {
            setItensBemEstarOntem([]);
          }
        } catch (error) {
          console.error("Erro ao carregar históricos na Home:", error);
        } finally {
          setCarregando(false);
        }
      }

      carregarHistoricos();
    }, [])
  );

  const ontem = new Date(agora);
  ontem.setDate(ontem.getDate() - 1);
  const dataOntemFormatada = ontem.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
  });

  const horaFormatada = agora.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const dataHojeFormatada = agora.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  });

  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Saudação */}
        <Text style={styles.saudacao}>
          Olá, {funcionarioMock.getNome()?.split(" ")[0]}
        </Text>

        {/* Bloco 1: Horário Atual em Destaque */}
        <Surface style={styles.relogioCard} elevation={1}>
          <Text style={styles.relogioHora}>{horaFormatada}</Text>
          <Text style={styles.relogioData}>{dataHojeFormatada}</Text>
        </Surface>

        {/* Bloco 2: Os dois Cards de Histórico */}
        {carregando ? (
          <ActivityIndicator
            size="small"
            color="#1D6B4E"
            style={styles.loader}
          />
        ) : (
          <>
            <Historicos
              titulo="Pontos de Ontem"
              subtitulo={dataOntemFormatada}
              itens={itensPontoOntem}
              mensagemVazia="Nenhum registro de ponto encontrado ontem."
            />

            <Historicos
              titulo="Bem-Estar de Ontem"
              subtitulo={dataOntemFormatada}
              itens={itensBemEstarOntem}
              mensagemVazia="Nenhum check-in de bem-estar registrado ontem."
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F5F3EE",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 28,
  },
  saudacao: {
    fontSize: 22,
    fontWeight: "700",
    color: "#16251E",
    marginBottom: 14,
  },
  relogioCard: {
    backgroundColor: "#1D6B4E",
    borderRadius: 16,
    paddingVertical: 22,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  relogioHora: {
    fontSize: 42,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  relogioData: {
    fontSize: 14,
    color: "#E3EFE9",
    marginTop: 4,
    textTransform: "capitalize",
  },
  loader: {
    marginTop: 28,
  },
});

export default PageHome;