import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import FuncionarioRepository from "../repositories/FuncionarioRepository";
import { auth } from "../utils/firebase-init";
import Funcionario from "../models/Funcionario";

const funcionarioRepository = new FuncionarioRepository();

function useAuthService() {
  const cadastrarEmailSenha = async (
    funcionario: Funcionario,
    senha: string
  ): Promise<void> => {
    const email = funcionario.getEmail();

    if (!email || !senha) {
      throw new Error("E-mail e senha são obrigatórios.");
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        senha
      );

      funcionario.setId(userCredential.user.uid);
      await funcionarioRepository.salvar(funcionario);

      await sendEmailVerification(userCredential.user);
      await signOut(auth);
    } catch (error) {
      throw error;
    }
  };

  const loginEmailSenha = async (
    email: string,
    senha: string
  ): Promise<Funcionario> => {
    if (!email.trim() || !senha) {
      throw new Error("Informe e-mail e senha.");
    }

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email.trim().toLowerCase(),
        senha
      );

      if (!userCredential.user.emailVerified) {
        await signOut(auth);
        throw new Error(
          "Verifique seu e-mail antes de acessar. Confira sua caixa de entrada."
        );
      }

      const funcionario = await funcionarioRepository.buscarId(
        userCredential.user.uid
      );

      if (!funcionario) {
        throw new Error("Cadastro do funcionário não encontrado no banco.");
      }

      return funcionario;
    } catch (error) {
      throw error;
    }
  };

  const recuperarSenha = async (email: string): Promise<void> => {
    if (!email.trim()) {
      throw new Error("Informe o e-mail para recuperação de senha.");
    }

    try {
      await sendPasswordResetEmail(auth, email.trim().toLowerCase());
    } catch (error) {
      throw error;
    }
  };

  const buscarFuncionario = async(id: string): Promise<Funcionario | null> =>{
    if (!id) return null;
    try{
        const funcionarioBusca = await funcionarioRepository.buscarId(id)
        return funcionarioBusca;
    }catch(error){
        throw error;
    }
  }

  const atualizarPerfil = async (funcionario: Funcionario): Promise<Funcionario> =>{
    try{
      const funcionarioAtualizado = await funcionarioRepository.salvar(funcionario)
      return funcionarioAtualizado
    }catch(error){
      throw error;
    }
  }

  return {
    cadastrarEmailSenha,
    loginEmailSenha,
    recuperarSenha,
    buscarFuncionario,
    atualizarPerfil 
  };
}

export default useAuthService;