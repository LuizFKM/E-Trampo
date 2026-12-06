import BemEstar, { NivelDisposicao, NivelEstresse, NivelHumor } from "../models/BemEstar";
import Funcionario from "../models/Funcionario";
import BemEstarRepository from "../repositories/BemEstarRepository";

function useBemEstarService(){
    
    const gerarIdDoDia = (data: Date): string => {
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");
    return `${ano}-${mes}-${dia}`;
  };

  const registrarBemEstar = async (
    funcionario: Funcionario, 
    dataHora: Date, 
    nivelHumor: NivelHumor, 
    nivelEstresse: NivelEstresse, 
    nivelDisposicao: NivelDisposicao

    ):Promise<BemEstar> => {
    
        try{
        const funcionarioId = funcionario.getId();
        if(!funcionarioId){
            throw new Error("Funcionário com código ID inválido")
        }

        const repository = new BemEstarRepository(funcionarioId);
        const idDia = gerarIdDoDia(dataHora)

        let registroDoDia = await repository.buscarId(idDia);

        if(registroDoDia){
            throw new Error("Bem estar do dia já registrado!")
        }else{
            registroDoDia = new BemEstar({
                id: idDia,
                nivelHumor,
                nivelDisposicao,
                nivelEstresse
            });

            funcionario.registrarBemEstar(registroDoDia);
        }

            await repository.salvar(registroDoDia);

            return registroDoDia;

    }catch(error){
        throw error;
    }
  };

  const buscarBemEstarDeHoje = async(
    funcionarioId: string
  ): Promise<BemEstar | null> => {
    try{
        
        const repository = new BemEstarRepository(funcionarioId);
        const idDia = gerarIdDoDia(new Date());
        return await repository.buscarId(idDia);

    }catch(error){
        throw error;
    }
  };

  const listarHistorico = async(
    funcionarioId: string
  ): Promise<BemEstar[]> => {
    try{
        const repository = new BemEstarRepository(funcionarioId);
        return await repository.listarTodos();
    }catch(error){
        throw(error)
    }
  };

  const obterDataDeOntem = (): Date => {
  const ontem = new Date();
  ontem.setDate(ontem.getDate() - 1);
  return ontem;
};

const buscarBemEstarDeOntem = async (
  funcionarioId: string
): Promise<BemEstar | null> => {
  try {
    const repository = new BemEstarRepository(funcionarioId);
    const idOntem = gerarIdDoDia(obterDataDeOntem());
    return await repository.buscarId(idOntem);
  } catch (error) {
    throw error;
  }
};

  return {registrarBemEstar, buscarBemEstarDeHoje, listarHistorico, buscarBemEstarDeOntem}

}

export default useBemEstarService;