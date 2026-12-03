import { Pressable, StyleSheet, View } from "react-native";
import { Surface, Text } from "react-native-paper";





const OPCOES_NIVEIS = [1, 2, 3, 4, 5];

function NiveisBemEstar({ title, valorSelecionado, onSelecionar, corAtiva = '#1D6B4E' }) {
  return (
    <View style={styles.container}>
      <Text variant="titleMedium" style={styles.title}>
        {title}
      </Text>

      <View style={styles.row}>
        {OPCOES_NIVEIS.map((nivel) => {
          const selecionado = valorSelecionado === nivel;

          return (
            <Pressable
              key={nivel}
              onPress={() => onSelecionar(nivel)}
              style={({ pressed }) => [
                styles.pressable,
                pressed && { opacity: 0.7 },
              ]}
            >
              <Surface
                style={[
                  styles.surface,
                  selecionado && { backgroundColor: corAtiva },
                ]}
                elevation={selecionado ? 1 : 4}
              >
                <Text
                  style={[
                    styles.numero,
                    selecionado && styles.numeroSelecionado,
                  ]}
                >
                  {nivel}
                </Text>
              </Surface>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  title: {
    marginBottom: 8,
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  pressable: {
    flex: 1,
  },
  surface: {
    height: 48,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  numero: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  numeroSelecionado: {
    color: "#fff",
  },
});
export default NiveisBemEstar;