import BaseModel from "./BaseModel";
import BemEstar from "./BemEstar";
import RegistroPonto from "./RegistroPonto";

class Funcionario extends BaseModel{
    private nome: string | null;
    private email: string | null;
    private senha: string | null;
    private cpf: string | null;
    private registroPonto: RegistroPonto[] | undefined;
    private bemEstar: BemEstar[] | undefined;



    constructor(dados?:any){
        super(dados);
        this.nome = dados?.nome || null;
        this.email = dados?.email || null;
        this.senha = dados?.senha || null;
        this.cpf = dados?.cpf || null;
    }

    registrarPonto(registroPonto: RegistroPonto){
        if(!this.registroPonto){
            this.registroPonto = [];
        }
        this.registroPonto.push(registroPonto);
    }

    registrarBemEstar(bemEstar: BemEstar){
        if(!this.bemEstar){
            this.bemEstar = [];
        }
        this.bemEstar.push(bemEstar);
    }

    getNome(){
        return this.nome;
    }
    getEmail(){
        return this.email;
    }
    getSenha(){   
        return this.senha;
    }
    getCpf(){
        return this.cpf;
    }

    getRegistroPonto(){
        return this.registroPonto;
    }

}