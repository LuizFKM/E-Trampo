abstract class BaseModel{
    private id: string | null;
    private criadoEm: Date | null;
    private atualizadoEm: Date | null;

    constructor(dados?:any){
        this.id = dados?.id || null;
        this.criadoEm = dados?.criadoEm || new Date();
        this.atualizadoEm = dados?.atualizadoEm || new Date();
    }

    toFirestore(): any {
        const {...dados} = this;
        return dados
    }

    fromFirestore(snapshot: any, options?: any): BaseModel{
        const dados = snapshot.data(options)
        this.id = snapshot.id
        this.criadoEm = snapshot.criadoEm
        this.atualizadoEm = snapshot.atualizadoEm
        return this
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

    setId(id: string){
        this.id = id
    }

    setAtualizadoEm(atualizadoEm: Date){
        this.atualizadoEm = atualizadoEm
    }

}

export default BaseModel;