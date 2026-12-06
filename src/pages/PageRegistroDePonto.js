import { useEffect, useState } from "react";
import { View, Alert, StyleSheet, ScrollView } from "react-native";
import { Button, Card, Icon, Surface, Text } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from "expo-location";
import LocalizacaoMapa from "../components/LocalizacaoMapa";
import useRegistroPontoService from "../services/registroPontoService";
import Funcionario from "../models/Funcionario";
import Jornada, { Turno, TipoEscala } from "../models/Jornada";

const LOCAL_EMPRESA = {
    latitude: -26.4832633,
    longitude: -51.9873073,
};
const RAIO_PERMITIDO_METROS = 1000;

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

function calcularDistanciaMetros(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const toRad = (v) => (v * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    return Math.round(R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))));
}

function PageRegistroDePonto() {
    const [funcionario] = useState(funcionarioMock);
    const [localizacao, setLocalizacao] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [batidasHoje, setBatidasHoje] = useState([]); // Array de Date[]

    const { registrarPonto, buscarPontoDeHoje } = useRegistroPontoService();

    const distancia = localizacao
        ? calcularDistanciaMetros(
            localizacao.latitude,
            localizacao.longitude,
            LOCAL_EMPRESA.latitude,
            LOCAL_EMPRESA.longitude
        )
        : null;

    const dentroDaArea =
        distancia !== null && distancia <= RAIO_PERMITIDO_METROS;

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
                latitudeDelta: 0.004,
                longitudeDelta: 0.004,
            });
        } catch (e) {
            console.error(e);
            Alert.alert("Erro", "Não foi possível obter sua localização.");
        } finally {
            setCarregando(false);
        }
    }

    async function carregarPontosDeHoje() {
        try {
            const registroDoDia = await buscarPontoDeHoje(funcionario.getId());
            if (registroDoDia) {
                setBatidasHoje(registroDoDia.getBatidas());
            }
        } catch (error) {
            console.error("Erro ao carregar pontos de hoje:", error);
        }
    }

    function formatarHora(data) {
        return data.toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
        });
    }

    async function handleRegistrarPonto() {
        if (!localizacao) return;
        setSalvando(true);

        try {
            const agora = new Date();
            const localFormatado = `${localizacao.latitude.toFixed(5)}, ${localizacao.longitude.toFixed(5)}`;

            const registroAtualizado = await registrarPonto(
                funcionario,
                agora,
                localFormatado
            );

            setBatidasHoje([...registroAtualizado.getBatidas()]);
            Alert.alert("Sucesso", "Registro realizado com sucesso!");
        } catch (err) {
            console.error(err);
            Alert.alert("Erro", "Erro ao registrar o ponto!");
        } finally {
            setSalvando(false);
        }
    }

    useEffect(() => {
        obterLocalizacao();
        carregarPontosDeHoje();
    }, []);

    return (
        <SafeAreaView style={styles.screen} edges={["bottom"]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.mapWrapper}>
                    <LocalizacaoMapa
                        localizacao={localizacao}
                        localEmpresa={LOCAL_EMPRESA}
                        raioMetros={RAIO_PERMITIDO_METROS}
                    />

                    <Surface style={styles.distanceBanner} elevation={2}>
                        <Icon
                            source={dentroDaArea ? "check" : "alert-circle-outline"}
                            size={20}
                            color={dentroDaArea ? "#1D6B4E" : "#B3261E"}
                        />
                        <Text style={styles.distanceText}>
                            {distancia !== null
                                ? `Você está a ${distancia} m do local de trabalho`
                                : "Calculando distância do local de trabalho..."}
                        </Text>
                    </Surface>
                </View>

                <View style={styles.body}>
                    <Card mode="outlined" style={styles.card}>
                        <Card.Content>
                            <View style={styles.cardHeader}>
                                <Text style={styles.cardTitle}>Hoje</Text>
                                <View
                                    style={[styles.badge, !dentroDaArea && styles.badgeFora]}
                                >
                                    <Text
                                        style={[
                                            styles.badgeText,
                                            !dentroDaArea && styles.badgeTextFora,
                                        ]}
                                    >
                                        {dentroDaArea
                                            ? "Dentro da área permitida"
                                            : "Fora da área permitida"}
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.registrosContainer}>
                                {batidasHoje.map((item, index) => (
                                    <Surface style={styles.surface} key={index}>
                                        <View style={styles.registroTextContainer}>
                                            <Text style={styles.registroHora}>{formatarHora(item.dataHora)}</Text>
                                            <Text style={styles.registroSub}>
                                                {item.tipo} • {item.status}
                                            </Text>
                                        </View>
                                    </Surface>
                                ))}
                            </View>
                        </Card.Content>
                    </Card>

                    <Button
                        mode="contained"
                        icon="clock-outline"
                        onPress={handleRegistrarPonto}
                        loading={salvando}
                        disabled={!localizacao || carregando || salvando || !dentroDaArea}
                        buttonColor="#1D6B4E"
                        textColor="#FFFFFF"
                        style={styles.botaoRegistrar}
                        contentStyle={styles.botaoContent}
                        labelStyle={styles.botaoLabel}
                    >
                        Registrar Ponto
                    </Button>

                    <View style={styles.infoFooter}>
                        <Icon source="map-marker-outline" size={20} color="#6E7772" />
                        <Text style={styles.infoText}>
                            Pedimos a permissão de localização antes do primeiro registro. O
                            ponto só vale dentro de {RAIO_PERMITIDO_METROS} m da empresa.
                        </Text>
                    </View>
                </View>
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
        flexGrow: 1,
    },
    mapWrapper: {
        height: 290,
        width: "100%",
        position: "relative",
    },
    distanceBanner: {
        position: "absolute",
        bottom: 14,
        left: 16,
        right: 16,
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 14,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    distanceText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#16251E",
        flex: 1,
    },
    body: {
        padding: 16,
        gap: 18,
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderColor: "#E5E2DA",
        borderRadius: 16,
    },
    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#16251E",
    },
    badge: {
        backgroundColor: "#E3EFE9",
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 20,
    },
    badgeFora: {
        backgroundColor: "#FDECEC",
    },
    badgeText: {
        color: "#1D6B4E",
        fontSize: 12,
        fontWeight: "600",
    },
    badgeTextFora: {
        color: "#B3261E",
    },
    registroRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 4,
    },
    registroLabel: {
        fontSize: 16,
        fontWeight: "600",
        color: "#16251E",
    },
    registroSub: {
        fontSize: 13,
        color: "#6E7772",
        marginTop: 2,
    },
    registroHora: {
        fontSize: 18,
        fontWeight: "600",
        color: "#16251E",
    },
    divider: {
        marginVertical: 12,
        backgroundColor: "#ECEAE3",
    },
    botaoRegistrar: {
        borderRadius: 16,
    },
    botaoContent: {
        height: 54,
    },
    botaoLabel: {
        fontSize: 17,
        fontWeight: "600",
    },
    infoFooter: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 8,
        paddingHorizontal: 4,
    },
    infoText: {
        flex: 1,
        fontSize: 13,
        lineHeight: 18,
        color: "#6E7772",
    },

    registrosContainer: {
        flexWrap: "wrap",
        flexDirection: "row",
        gap: 12,
    },
    registroTextContainer: {
        alignItems: "center",
        padding: 12,
    },
    surface: {
        height: 48,
        borderRadius: 4,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#ffffff",
    },
});

export default PageRegistroDePonto;