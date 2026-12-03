import { View, Platform, StyleSheet } from "react-native";
import { ActivityIndicator, Text } from "react-native-paper";
import MapView, { Circle, Marker, UrlTile } from "react-native-maps";

function LocalizacaoMapa({ localizacao, raioMetros }) {
    if (!localizacao) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" />
                <Text style={styles.loadingText}>Obtendo localização GPS...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <MapView
                style={styles.map}
                initialRegion={localizacao}
                mapType={Platform.OS === "android" ? "none" : "standard"}
            >
                <UrlTile
                    urlTemplate="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
                    maximumZ={19}
                    flipY={false}
                    shouldReplaceMapContent={true}
                />
                <Circle
                    center={localizacao}
                    radius={raioMetros}
                    strokeWidth={2}
                    strokeColor="#1D6B4E"
                    fillColor="rgba(29, 107, 78, 0.15)"
                    lineDashPattern={[6, 6]}
                />
                <Marker
                    coordinate={{
                        latitude: localizacao.latitude,
                        longitude: localizacao.longitude,
                    }}
                    title="Você está aqui"
                    description="Localização atual"
                />

            </MapView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 12,
    },
    loadingText: {
        opacity: 0.7,
    },
    map: {
        flex: 1,
        width: "100%",
    },
});

export default LocalizacaoMapa;