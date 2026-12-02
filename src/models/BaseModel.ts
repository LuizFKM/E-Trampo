abstract class BaseModel{
    private id: string | null;
    private criadoEm: Date | null;
    private atualizadoEm: Date | null;

    constructor(dados?:any){
        this.id = dados?.id || null;
        this.criadoEm = dados?.criadoEm || new Date();
        this.atualizadoEm = dados?.atualizadoEm || new Date();
    }


    getId(){
        return this.id;
    }

    getCriadoEm(){
        return this.criadoEm;
    }

    getAtualizadoEm(){
        return this.atualizadoEm;
    }   

}

export default BaseModel;