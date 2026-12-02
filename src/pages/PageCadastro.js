import React from "react";
import { Image, ScrollView, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";

function PageCadastro() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >   
        <View style={styles.header}>
            <Image
                source={require('../../assets/Logo E-Trampo.jpg')}
                style={styles.logo}
             />
        <Text style={styles.titulo}>E-Trampo</Text>
        </View>
        <Text style={styles.subtitulo}>Cadastro de funcionário</Text>
      <TextInput
        label="Nome Completo"
        mode="outlined"
        left={<TextInput.Icon icon="account-outline" color="#55655D" />}
        outlineColor="#DDD9CC"
        activeOutlineColor="#1D6B4E"
        textColor="#16251E"
        outlineStyle={styles.inputOutline}
        style={styles.input}
      />

      <TextInput
        label="CPF"
        mode="outlined"
        keyboardType="numeric"
        left={<TextInput.Icon icon="card-account-details-outline" color="#55655D" />}
        outlineColor="#DDD9CC"
        activeOutlineColor="#1D6B4E"
        textColor="#16251E"
        outlineStyle={styles.inputOutline}
        style={styles.input}
      />

      <TextInput
        label="Email"
        mode="outlined"
        keyboardType="email-address"
        autoCapitalize="none"
        left={<TextInput.Icon icon="email-outline" color="#55655D" />}
        outlineColor="#DDD9CC"
        activeOutlineColor="#1D6B4E"
        textColor="#16251E"
        outlineStyle={styles.inputOutline}
        style={styles.input}
      />

      <TextInput
        label="Senha"
        mode="outlined"
        secureTextEntry={true}
        left={<TextInput.Icon icon="lock-outline" color="#55655D" />}
        outlineColor="#DDD9CC"
        activeOutlineColor="#1D6B4E"
        textColor="#16251E"
        outlineStyle={styles.inputOutline}
        style={styles.input}
      />

      <Button
        mode="contained"
        onPress={() => console.log("Pressed")}
        buttonColor="#1D6B4E"
        textColor="#FFFFFF"
        style={styles.button}
        contentStyle={styles.buttonContent}
        labelStyle={styles.buttonLabel}
      >
        Cadastrar
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F8F7F4",
  },
  titulo:{
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    alignSelf: "center",
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: "500",
    marginBottom: 24,
    alignSelf: "center",
  },
  header: {
    flexDirection: "row",      // Coloca os elementos um ao lado do outro
    alignItems: "center",      // Alinha o texto no centro vertical da imagem
    justifyContent: "center",  // Centraliza o conjunto todo horizontalmente na tela
    gap: 12,                   // Espaço entre a logo e o título
    marginBottom: 8,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 6,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#16251E",
  },
  container: {
    padding: 16,
    flexGrow: 1,             // Faz a área interna ocupar toda a altura disponível da tela
    justifyContent: "center",
    gap: 16,
  },
  input: {
    backgroundColor: "#FFFFFF",
    fontSize: 16,
  },
  inputOutline: {
    borderRadius: 12,
    borderWidth: 1.5,
  },
  button: {
    borderRadius: 14,
    marginTop: 4,
  },
  buttonContent: {
    height: 48,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
});

export default PageCadastro;