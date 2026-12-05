import RegistroPonto, { StatusPonto } from "../models/RegistroPonto";
import BaseRepository from "./BaseRepository";

class RegistroPontoRepository extends BaseRepository<RegistroPonto> {
  constructor(funcionarioId: string) {
    super(`funcionarios/${funcionarioId}/registrosPonto`, RegistroPonto);
  }

  async buscarPorStatus(status: StatusPonto): Promise<RegistroPonto[]> {
    return await this.buscarPorCampo("status", "==", status);
  }
}

export default RegistroPontoRepository;