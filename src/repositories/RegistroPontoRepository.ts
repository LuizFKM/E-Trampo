import RegistroPonto from "../models/RegistroPonto";
import BaseRepository from "./BaseRepository";

class RegistroPontoRepository extends BaseRepository<RegistroPonto>{
    
    constructor(){
        super("RegistroPonto", RegistroPonto)
    }
    
    async buscarPorStatus(StatusPonto: string): Promise<RegistroPonto[]>{
        const resultado = await this.buscarPorCampo('StatusPonto', '==', StatusPonto)
        return resultado

    }

}

export default RegistroPontoRepository;