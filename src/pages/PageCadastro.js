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
import {
  Button,
  Divider,
  SegmentedButtons,
  Text,
  TextInput,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import Jornada, { Turno, TipoEscala } from "../models/Jornada";
import Funcionario from "../models/Funcionario";
import useAuthService from "../services/cadastroService";

function formatarHorarioInput(texto) {
  const numeros = texto.replace(/\D/g, "").slice(0, 4);
  if (numeros.length <= 2) return numeros;
  return `${numeros.slice(0, 2)}:${numeros.slice(2)}`;
}

function formatarCpfInput(texto) {
  const numeros = texto.replace(/\D/g, "").slice(0, 11);
  return numeros
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function traduzirErroCadastro(code) {
  switch (code) {
    case "auth/email-already-in-use":
      return "Este e-mail já está cadastrado.";
    case "auth/invalid-email":
      return "O formato do e-mail é inválido.";
    case "auth/weak-password":
      return "A senha deve ter pelo menos 6 caracteres.";
    default:
      return "Não foi possível concluir o cadastro. Tente novamente.";
  }
}

function PageCadastro({ navigation }) {
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);

  const [turno, setTurno] = useState(Turno.Diurno);
  const [tipoEscala, setTipoEscala] = useState(TipoEscala.QuarentaSemanais);
  const [horasDiarias, setHorasDiarias] = useState("8");

  const [entradaManha, setEntradaManha] = useState("08:00");
  const [saidaAlmoco, setSaidaAlmoco] = useState("12:00");
  const [retornoAlmoco, setRetornoAlmoco] = useState("13:00");
  const [saidaFim, setSaidaFim] = useState("17:00");

  const { cadastrarEmailSenha } = useAuthService();

  // Referências para pular o foco automaticamente entre os campos
  const cpfRef = useRef(null);
  const emailRef = useRef(null);
  const senhaRef = useRef(null);
  const entradaRef = useRef(null);
  const saidaAlmocoRef = useRef(null);
  const retornoAlmocoRef = useRef(null);
  const saidaFimRef = useRef(null);

  function handleChangeHorario(texto, setter, proximoRef) {
    const formatado = formatarHorarioInput(texto);
    setter(formatado);

    if (formatado.length === 5) {
      if (proximoRef?.current) {
        proximoRef.current.focus();
      } else {
        Keyboard.dismiss();
      }
    }
  }

  function validarFormulario() {
    if (!nome.trim() || !cpf.trim() || !email.trim() || !senha.trim()) {
      Alert.alert("Atenção", "Preencha todos os dados pessoais e de acesso.");
      return false;
    }

    if (cpf.replace(/\D/g, "").length !== 11) {
      Alert.alert("CPF inválido", "Informe os 11 dígitos do CPF.");
      return false;
    }

    if (senha.length < 6) {
      Alert.alert("Senha curta", "A senha deve ter pelo menos 6 caracteres.");
      return false;
    }

    const regexHora = /^([01]\d|2[0-3]):([0-5]\d)$/;
    const horarios = [entradaManha, saidaAlmoco, retornoAlmoco, saidaFim];

    if (horarios.some((h) => !regexHora.test(h))) {
      Alert.alert(
        "Horário inválido",
        "Preencha todos os horários da jornada no formato HH:MM (ex: 08:00)."
      );
      return false;
    }

    return true;
  }

  async function handleCadastrar() {
    Keyboard.dismiss();
    if (!validarFormulario()) return;

    setCarregando(true);

    try {
      const jornada = new Jornada({
        turno,
        tipoEscala,
        horasDiarias: Number(horasDiarias) || 8,
        horariosPrevistos: [
          entradaManha,
          saidaAlmoco,
          retornoAlmoco,
          saidaFim,
        ],
      });

      const novoFuncionario = new Funcionario({
        nome: nome.trim(),
        cpf: cpf.replace(/\D/g, ""),
        email: email.trim().toLowerCase(),
        jornada,
      });

      await cadastrarEmailSenha(novoFuncionario, senha);

      Alert.alert(
        "Cadastro realizado!",
        "Enviamos um e-mail de confirmação. Verifique sua caixa de entrada antes de fazer login.",
        [
          {
            text: "Ir para Login",
            onPress: () => navigation?.goBack(),
          },
        ]
      );
    } catch (error) {
      console.error("Erro ao cadastrar funcionário:", error);
      const mensagem = error?.code
        ? traduzirErroCadastro(error.code)
        : error?.message || "Erro inesperado ao cadastrar.";
      Alert.alert("Erro no cadastro", mensagem);
    } finally {
      setCarregando(false);
    }
  }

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
            automaticallyAdjustKeyboardInsets={true}
          >
            {/* Cabeçalho */}
            <View style={styles.header}>
              <Image
                source={require("../../assets/logo-e-trampo.jpg")}
                style={styles.logo}
              />
              <Text style={styles.titulo}>E-Trampo</Text>
            </View>
            <Text style={styles.subtitulo}>Cadastro de funcionário</Text>

            {/* Seção 1: Dados Pessoais e Acesso */}
            <Text style={styles.sectionTitle}>Dados Pessoais e Acesso</Text>

            <TextInput
              label="Nome Completo"
              value={nome}
              onChangeText={setNome}
              returnKeyType="next"
              onSubmitEditing={() => cpfRef.current?.focus()}
              blurOnSubmit={false}
              mode="outlined"
              left={<TextInput.Icon icon="account-outline" color="#55655D" />}
              outlineColor="#DDD9CC"
              activeOutlineColor="#1D6B4E"
              textColor="#16251E"
              outlineStyle={styles.inputOutline}
              style={styles.input}
            />

            <TextInput
              ref={cpfRef}
              label="CPF"
              value={cpf}
              onChangeText={(t) => {
                const formatado = formatarCpfInput(t);
                setCpf(formatado);
                if (formatado.length === 14) emailRef.current?.focus();
              }}
              mode="outlined"
              keyboardType="numeric"
              left={
                <TextInput.Icon
                  icon="card-account-details-outline"
                  color="#55655D"
                />
              }
              outlineColor="#DDD9CC"
              activeOutlineColor="#1D6B4E"
              textColor="#16251E"
              outlineStyle={styles.inputOutline}
              style={styles.input}
            />

            <TextInput
              ref={emailRef}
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
              onSubmitEditing={Keyboard.dismiss}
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

            <Divider style={styles.divider} />

            {/* Seção 2: Configuração de Jornada */}
            <Text style={styles.sectionTitle}>Jornada de Trabalho</Text>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Turno</Text>
              <SegmentedButtons
                value={turno}
                onValueChange={setTurno}
                buttons={[
                  {
                    value: Turno.Diurno,
                    label: "Diurno",
                    icon: "white-balance-sunny",
                    checkedColor: "#1D6B4E",
                  },
                  {
                    value: Turno.Noturno,
                    label: "Noturno",
                    icon: "weather-night",
                    checkedColor: "#1D6B4E",
                  },
                ]}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Tipo de Escala</Text>
              <SegmentedButtons
                value={tipoEscala}
                onValueChange={setTipoEscala}
                buttons={[
                  {
                    value: TipoEscala.QuarentaSemanais,
                    label: "40h Semanais",
                    checkedColor: "#1D6B4E",
                  },
                  {
                    value: TipoEscala.DozePorTrinaESeis,
                    label: "12x36",
                    checkedColor: "#1D6B4E",
                  },
                ]}
              />
            </View>

            <TextInput
              label="Carga Horária Diária (horas)"
              value={horasDiarias}
              onChangeText={(t) =>
                setHorasDiarias(t.replace(/\D/g, "").slice(0, 2))
              }
              mode="outlined"
              keyboardType="numeric"
              left={<TextInput.Icon icon="timer-outline" color="#55655D" />}
              outlineColor="#DDD9CC"
              activeOutlineColor="#1D6B4E"
              textColor="#16251E"
              outlineStyle={styles.inputOutline}
              style={styles.input}
            />

            {/* Grade 2x2 com os 4 horários previstos */}
            <Text style={styles.fieldLabel}>Horários Previstos (HH:MM)</Text>

            <View style={styles.row}>
              <TextInput
                ref={entradaRef}
                label="Entrada"
                value={entradaManha}
                onChangeText={(t) =>
                  handleChangeHorario(t, setEntradaManha, saidaAlmocoRef)
                }
                selectTextOnFocus
                mode="outlined"
                keyboardType="numeric"
                placeholder="08:00"
                outlineColor="#DDD9CC"
                activeOutlineColor="#1D6B4E"
                textColor="#16251E"
                outlineStyle={styles.inputOutline}
                style={[styles.input, styles.halfInput]}
              />

              <TextInput
                ref={saidaAlmocoRef}
                label="Saída Almoço"
                value={saidaAlmoco}
                onChangeText={(t) =>
                  handleChangeHorario(t, setSaidaAlmoco, retornoAlmocoRef)
                }
                selectTextOnFocus
                mode="outlined"
                keyboardType="numeric"
                placeholder="12:00"
                outlineColor="#DDD9CC"
                activeOutlineColor="#1D6B4E"
                textColor="#16251E"
                outlineStyle={styles.inputOutline}
                style={[styles.input, styles.halfInput]}
              />
            </View>

            <View style={styles.row}>
              <TextInput
                ref={retornoAlmocoRef}
                label="Retorno Almoço"
                value={retornoAlmoco}
                onChangeText={(t) =>
                  handleChangeHorario(t, setRetornoAlmoco, saidaFimRef)
                }
                selectTextOnFocus
                mode="outlined"
                keyboardType="numeric"
                placeholder="13:00"
                outlineColor="#DDD9CC"
                activeOutlineColor="#1D6B4E"
                textColor="#16251E"
                outlineStyle={styles.inputOutline}
                style={[styles.input, styles.halfInput]}
              />

              <TextInput
                ref={saidaFimRef}
                label="Saída Final"
                value={saidaFim}
                onChangeText={(t) =>
                  handleChangeHorario(t, setSaidaFim, null)
                }
                selectTextOnFocus
                mode="outlined"
                keyboardType="numeric"
                placeholder="17:00"
                outlineColor="#DDD9CC"
                activeOutlineColor="#1D6B4E"
                textColor="#16251E"
                outlineStyle={styles.inputOutline}
                style={[styles.input, styles.halfInput]}
              />
            </View>

            <Button
              mode="contained"
              onPress={handleCadastrar}
              loading={carregando}
              disabled={carregando}
              buttonColor="#1D6B4E"
              textColor="#FFFFFF"
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              Cadastrar
            </Button>

            {navigation && (
              <Button
                mode="text"
                onPress={() => navigation.goBack()}
                disabled={carregando}
                textColor="#1D6B4E"
              >
                Já tenho conta • Voltar ao Login
              </Button>
            )}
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
    paddingBottom: 40,
    flexGrow: 1,
    gap: 14,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginTop: 8,
    marginBottom: 4,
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
    fontSize: 17,
    fontWeight: "500",
    color: "#55655D",
    marginBottom: 8,
    alignSelf: "center",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#16251E",
    marginTop: 4,
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#55655D",
  },
  divider: {
    marginVertical: 8,
    backgroundColor: "#E5E2DA",
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  halfInput: {
    flex: 1,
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
    marginTop: 8,
  },
  buttonContent: {
    height: 50,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
});

export default PageCadastro;