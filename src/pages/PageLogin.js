import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { Image, ScrollView, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";

function PageLogin({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);

  
  function handleLogin() {
    console.log("Login:", { email, senha });
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Image
          source={require("../../assets/logo-e-trampo.jpg")}
          style={styles.logo}
        />
        <Text style={styles.titulo}>E-Trampo</Text>
      </View>

      <Text style={styles.subtitulo}>Acesse sua conta</Text>

      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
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
        value={senha}
        onChangeText={setSenha}
        mode="outlined"
        secureTextEntry={!mostrarSenha}
        left={<TextInput.Icon icon="lock-outline" color="#55655D" />}
        right={
          <TextInput.Icon
            icon={mostrarSenha ? "eye-off-outline" : "eye-outline"}
            color="#55655D"
            onPress={() => setMostrarSenha(!mostrarSenha)}
          />
        }
        outlineColor="#DDD9CC"
        activeOutlineColor="#1D6B4E"
        textColor="#16251E"
        outlineStyle={styles.inputOutline}
        style={styles.input}
      />

      <Button
        mode="text"
        compact
        onPress={() => console.log("Esqueci minha senha")}
        textColor="#1D6B4E"
        style={styles.forgotButton}
        labelStyle={styles.forgotLabel}
      >
        Esqueci minha senha
      </Button>

      <Button
        mode="contained"
        onPress={() => navigation?.navigate("Home")}
        buttonColor="#1D6B4E"
        textColor="#FFFFFF"
        style={styles.button}
        contentStyle={styles.buttonContent}
        labelStyle={styles.buttonLabel}
      >
        Entrar
      </Button>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Ainda não tem conta?</Text>
        <Button
          mode="text"
          compact
          onPress={() => navigation?.navigate("Cadastro")}
          textColor="#1D6B4E"
          labelStyle={styles.registerLabel}
          
        >
          Cadastre-se
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F8F7F4",
  },
  container: {
    padding: 16,
    flexGrow: 1,
    justifyContent: "center",
    gap: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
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
  subtitulo: {
    fontSize: 18,
    fontWeight: "500",
    color: "#55655D",
    marginBottom: 16,
    alignSelf: "center",
  },
  input: {
    backgroundColor: "#FFFFFF",
    fontSize: 16,
  },
  inputOutline: {
    borderRadius: 12,
    borderWidth: 1.5,
  },
  forgotButton: {
    alignSelf: "flex-end",
    marginTop: -8,
  },
  forgotLabel: {
    fontSize: 14,
    fontWeight: "500",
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
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  footerText: {
    color: "#55655D",
    fontSize: 14,
  },
  registerLabel: {
    fontSize: 14,
    fontWeight: "700",
  },
});

export default PageLogin;