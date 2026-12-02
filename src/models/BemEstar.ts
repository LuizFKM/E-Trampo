import BaseModel from "./BaseModel";

enum NivelHumor {
    muitoBaixo = 1,
    baixo = 2,
    medio = 3,
    alto = 4,
    muitoAlto = 5
}

enum NivelDisposicao {
    muitoBaixo = 1,
    baixo = 2,
    medio = 3,
    alto = 4,
    muitoAlto = 5
}

enum NivelEstresse {
    muitoBaixo = 1,
    baixo = 2,
    medio = 3,
    alto = 4,
    muitoAlto = 5
}



class BemEstar extends BaseModel{
    private dataRegistro: Date | null;
    private nivelHumor: NivelHumor | null;
    private nivelDisposicao: NivelDisposicao | null;
    private nivelEstresse: NivelEstresse | null;

    constructor(dados?:any){
        super(dados);
        this.dataRegistro = dados?.dataRegistro || null;
        this.nivelHumor = dados?.nivelHumor || null;
        this.nivelDisposicao = dados?.nivelDisposicao || null;
        this.nivelEstresse = dados?.nivelEstresse || null;
    }   

    getDataRegistro(){
        return this.dataRegistro;
    }
    getNivelHumor(){
        return this.nivelHumor;
    }
    getNivelDisposicao(){
        return this.nivelDisposicao;
    }
    getNivelEstresse(){
        return this.nivelEstresse;
    }

}

export default BemEstar;