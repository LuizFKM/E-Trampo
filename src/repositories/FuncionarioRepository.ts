import Funcionario from "../models/Funcionario";
import BaseRepository from "./BaseRepository";

class FuncionarioRepository extends BaseRepository<Funcionario>{
    constructor(){
        super("Funcionarios", Funcionario)
    }

    async buscarPorEmail(email: string): Promise<Funcionario[]> {
        const resultado = await this.buscarPorCampo('email', '==', email)
        return resultado
    }

    async buscarPorNome(nome: string): Promise<Funcionario[]> {
        const resultado = await this.buscarPorCampo("nome", "==", nome)
        return resultado
    }
}

export default FuncionarioRepository