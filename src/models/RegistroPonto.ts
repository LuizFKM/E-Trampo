import BaseModel from "./BaseModel";

enum StatusPonto {
    Normal = "Normal",
    Atrasado = "Atrasado",
    Falta = "Falta",
}

class RegistroPonto extends BaseModel{
    private dataHora: Date | null;
    private status: StatusPonto | null;
    private local: string | null;
    private foto: string | null;
    private justificativa: string | null;

    constructor(dados?:any){
        super(dados);
        this.dataHora = dados?.dataHora || null;
        this.status = dados?.status || null;
        this.local = dados?.local || null;
        this.foto = dados?.foto || null;
        this.justificativa = dados?.justificativa || null;
    }
    
    getDataHora(){
        return this.dataHora;
    }
    getStatus(){
        return this.status;
    }
    getLocal(){
        return this.local;
    }
    getFoto(){
        return this.foto;
    }
    getJustificativa(){
        return this.justificativa;
    }
}

export default RegistroPonto;