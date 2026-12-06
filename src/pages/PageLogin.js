import React, { useRef, useState } from "react";
import {
  Alert,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch } from "react-redux";
import { setFuncionarioLogado } from "../slices/funcionarioLogadoSlice";
import useAuthService from "../services/cadastroService";

function traduzirErroAuth(code) {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "E-mail ou senha incorretos.";
    case "auth/invalid-email":
      return "O formato do e-mail é inválido.";
    case "auth/too-many-requests":
      return "Muitas tentativas seguidas. Aguarde alguns instantes.";
    default:
      return "Não foi possível concluir a operação. Tente novamente.";
  }
}

function PageLogin({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loadingLogin, setLoadingLogin] = useState(false);
  const [loadingRecuperacao, setLoadingRecuperacao] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const senhaRef = useRef(null);
  const dispatch = useDispatch();
  const { loginEmailSenha, recuperarSenha } = useAuthService();

  async function handleLogin() {
    Keyboard.dismiss();

    if (!email.trim() || !senha) {
      Alert.alert("Atenção", "Preencha o e-mail e a senha.");
      return;
    }

    try {
      setLoadingLogin(true);
      const funcionario = await loginEmailSenha(email, senha);

      // Salva os dados serializados no Redux
      dispatch(
        setFuncionarioLogado({
          id: funcionario.getId(),
          ...funcionario.toFirestore(),
        })
      );
    } catch (err) {
      console.error(err);
      const mensagem = err?.code
        ? traduzirErroAuth(err.code)
        : err?.message || "Erro ao logar.";
      Alert.alert("Falha no login", mensagem);
    } finally {
      setLoadingLogin(false);
    }
  }

  async function recuperarSenhaFuncionario() {
    Keyboard.dismiss();

    if (!email.trim()) {
      Alert.alert(
        "Informe o e-mail",
        "Digite seu e-mail no campo acima para receber o link de redefinição."
      );
      return;
    }

    try {
      setLoadingRecuperacao(true);
      await recuperarSenha(email);
      Alert.alert(
        "E-mail enviado",
        "Um link foi enviado para recuperar sua senha."
      );
    } catch (err) {
      console.error(err);
      const mensagem = err?.code
        ? traduzirErroAuth(err.code)
        : err?.message || "Erro ao recuperar senha.";
      Alert.alert("Erro", mensagem);
    } finally {
      setLoadingRecuperacao(false);
    }
  }

  const bloqueado = loadingLogin || loadingRecuperacao;

  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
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
              returnKeyType="next"
              onSubmitEditing={() => senhaRef.current?.focus()}
              blurOnSubmit={false}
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
              ref={senhaRef}
              label="Senha"
              value={senha}
              onChangeText={setSenha}
              returnKeyType="done"
              onSubmitEditing={handleLogin}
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
              loading={loadingRecuperacao}
              disabled={bloqueado}
              mode="text"
              compact
              onPress={recuperarSenhaFuncionario}
              textColor="#1D6B4E"
              style={styles.forgotButton}
              labelStyle={styles.forgotLabel}
            >
              Esqueci minha senha
            </Button>

            <Button
              loading={loadingLogin}
              disabled={bloqueado}
              mode="contained"
              onPress={handleLogin}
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
                disabled={bloqueado}
                onPress={() => navigation?.navigate("Cadastro")}
                textColor="#1D6B4E"
                labelStyle={styles.registerLabel}
              >
                Cadastre-se
              </Button>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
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