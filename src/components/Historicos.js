import { View, StyleSheet } from "react-native";
import { Card, Divider, Icon, Text } from "react-native-paper";

/**
 * Props esperadas:
 * - titulo: string (ex: "Histórico Recente" ou "Registros de Ontem")
 * - subtitulo?: string (ex: "04/12/2026")
 * - itens: Array<{
 *     id: string | number;
 *     titulo: string;       // Ex: "08:02 • Entrada" ou "Humor: Bom"
 *     subtitulo?: string;   // Ex: "Normal" ou "Disposição: Alta • Estresse: Baixo"
 *     valorDireita?: string;// Ex: "08:02" ou "4/5"
 *     destaqueCor?: "normal" | "alerta"; // Muda a cor da pílula/status
 *     icone?: string;       // Nome do ícone MaterialCommunityIcons (ex: "clock-check-outline")
 *   }>
 * - mensagemVazia?: string
 */
function Historicos({
  titulo = "Histórico Anterior",
  subtitulo,
  itens = [],
  mensagemVazia = "Nenhum registro encontrado para o período anterior.",
}) {
  return (
    <Card mode="outlined" style={styles.card}>
      <Card.Content>
        {/* Cabeçalho do Card */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Icon source="history" size={20} color="#1D6B4E" />
            <Text style={styles.titulo}>{titulo}</Text>
          </View>

          {subtitulo ? (
            <View style={styles.dataBadge}>
              <Text style={styles.dataBadgeText}>{subtitulo}</Text>
            </View>
          ) : null}
        </View>

        {/* Lista de Itens ou Estado Vazio */}
        {itens.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>{mensagemVazia}</Text>
          </View>
        ) : (
          <View style={styles.listaContainer}>
            {itens.map((item, index) => {
              const ehAlerta = item.destaqueCor === "alerta";

              return (
                <View key={item.id ?? index}>
                  <View style={styles.itemRow}>
                    {/* Ícone lateral opcional */}
                    {item.icone ? (
                      <View
                        style={[
                          styles.iconWrapper,
                          ehAlerta && styles.iconWrapperAlerta,
                        ]}
                      >
                        <Icon
                          source={item.icone}
                          size={18}
                          color={ehAlerta ? "#B3261E" : "#1D6B4E"}
                        />
                      </View>
                    ) : null}

                    {/* Textos principais */}
                    <View style={styles.itemTextos}>
                      <Text style={styles.itemTitulo}>{item.titulo}</Text>
                      {item.subtitulo ? (
                        <Text
                          style={[
                            styles.itemSubtitulo,
                            ehAlerta && styles.itemSubtituloAlerta,
                          ]}
                        >
                          {item.subtitulo}
                        </Text>
                      ) : null}
                    </View>

                    {/* Valor/Badge à direita */}
                    {item.valorDireita ? (
                      <View
                        style={[
                          styles.valorBadge,
                          ehAlerta && styles.valorBadgeAlerta,
                        ]}
                      >
                        <Text
                          style={[
                            styles.valorTexto,
                            ehAlerta && styles.valorTextoAlerta,
                          ]}
                        >
                          {item.valorDireita}
                        </Text>
                      </View>
                    ) : null}
                  </View>

                  {/* Divisor entre os itens (exceto no último) */}
                  {index < itens.length - 1 && (
                    <Divider style={styles.divider} />
                  )}
                </View>
              );
            })}
          </View>
        )}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E2DA",
    borderRadius: 16,
    marginTop: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  titulo: {
    fontSize: 17,
    fontWeight: "700",
    color: "#16251E",
  },
  dataBadge: {
    backgroundColor: "#F5F3EE",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E2DA",
  },
  dataBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6E7772",
  },
  emptyContainer: {
    paddingVertical: 14,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 13,
    color: "#6E7772",
    textAlign: "center",
  },
  listaContainer: {
    gap: 2,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    gap: 12,
  },
  iconWrapper: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#E3EFE9",
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrapperAlerta: {
    backgroundColor: "#FDECEC",
  },
  itemTextos: {
    flex: 1,
  },
  itemTitulo: {
    fontSize: 15,
    fontWeight: "600",
    color: "#16251E",
  },
  itemSubtitulo: {
    fontSize: 12,
    color: "#6E7772",
    marginTop: 2,
  },
  itemSubtituloAlerta: {
    color: "#B3261E",
    fontWeight: "500",
  },
  valorBadge: {
    backgroundColor: "#E3EFE9",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  valorBadgeAlerta: {
    backgroundColor: "#FDECEC",
  },
  valorTexto: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1D6B4E",
  },
  valorTextoAlerta: {
    color: "#B3261E",
  },
  divider: {
    backgroundColor: "#ECEAE3",
  },
});

export default Historicos;