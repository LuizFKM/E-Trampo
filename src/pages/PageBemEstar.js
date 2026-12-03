import { useState } from "react";
import NiveisBemEstar from "../components/NiveisBemEstar";
import { Button, Text } from "react-native-paper";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";



function PageBemEstar() {
    const [humor, setHumor] = useState(null);
    const [disposicao, setDisposicao] = useState(null);
    const [estresse, setEstresse] = useState(null);

    function handleSalvar() {
        humor,
            disposicao,
            estresse
            console.log({ humor, disposicao, estresse })
    }



    return (
        <SafeAreaView style={styles.container}  >
            <Text style={styles.titulo}>
                Check-in de hoje
            </Text>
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

            <Button mode="contained" onPress={handleSalvar} disabled={!humor || !disposicao || !estresse} style={styles.button}>
                Registrar
            </Button>
        </SafeAreaView>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    button: {
        marginTop: 24,
        backgroundColor: "#2d684c",
    },
    titulo: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#16251E",
    }
});
export default PageBemEstar;