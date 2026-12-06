import BemEstar, { NivelHumor } from "../models/BemEstar";
import BaseRepository from "./BaseRepository";

class BemEstarRepository extends BaseRepository<BemEstar>{
    constructor(funcionarioId: string){
        super(`funcionarios/${funcionarioId}/bemStar`, BemEstar);
    }

    async buscarPorHumor(humor: NivelHumor): Promise<BemEstar[]>{
        return await this.buscarPorCampo("humor", "==", humor)
    }

}

export default BemEstarRepository