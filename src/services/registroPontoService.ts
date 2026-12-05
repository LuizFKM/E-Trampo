import RegistroPonto, { StatusPonto } from "../models/RegistroPonto";
import Funcionario from "../models/Funcionario";
import Jornada from "../models/Jornada";
import RegistroPontoRepository from "../repositories/RegistroPontoRepository";

const TOLERANCIA_MINUTOS = 10;

function useRegistroPontoService() {
  // Gera o ID no formato "YYYY-MM-DD" respeitando o fuso horário local
  const gerarIdDoDia = (data: Date): string => {
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");
    return `${ano}-${mes}-${dia}`;
  };

  // Compara o horário da primeira batida com o horário de entrada da Jornada
  const avaliarStatusEntrada = (
    dataBatida: Date,
    jornada?: Jornada
  ): StatusPonto => {
    const horarioPrevisto = jornada?.getHorarioEntrada();
    if (!horarioPrevisto) return StatusPonto.Normal;

    const [horaPrevista, minutoPrevisto] = horarioPrevisto
      .split(":")
      .map(Number);

    const minutosPrevistos = horaPrevista * 60 + minutoPrevisto;
    const minutosBatida =
      dataBatida.getHours() * 60 + dataBatida.getMinutes();

    return minutosBatida > minutosPrevistos + TOLERANCIA_MINUTOS
      ? StatusPonto.Atrasado
      : StatusPonto.Normal;
  };

  const registrarPonto = async (
    funcionario: Funcionario,
    dataHora: Date,
    local: string,
    justificativa: string | null = null
  ): Promise<RegistroPonto> => {
    try {
      const funcionarioId = funcionario.getId();
      if (!funcionarioId) {
        throw new Error("Funcionário não possui ID válido.");
      }

      const repository = new RegistroPontoRepository(funcionarioId);
      const idDia = gerarIdDoDia(dataHora);

      // 1. Busca se já existe registro aberto hoje na subcoleção
      let registroDoDia = await repository.buscarId(idDia);

      if (registroDoDia) {
        // Batidas subsequentes do dia (ex: 12:00, 13:00, 17:00)
        registroDoDia.adicionarDataHora(dataHora);
        registroDoDia.setLocal(local);
        if (justificativa) {
          registroDoDia.setJustificativa(justificativa);
        }
      } else {
        // Primeira batida do dia (ex: 08:00) -> avalia atraso pela Jornada
        const statusCalculado = avaliarStatusEntrada(
          dataHora,
          funcionario.getJornada()
        );

        registroDoDia = new RegistroPonto({
          id: idDia,
          dataHora: [dataHora],
          status: statusCalculado,
          local,
          justificativa,
        });

        // Sincroniza a composição em memória no objeto Funcionario
        funcionario.registrarPonto(registroDoDia);
      }

      // 2. Salva no Firestore (como já tem id = "YYYY-MM-DD", o BaseRepository usa setDoc)
      await repository.salvar(registroDoDia);

      return registroDoDia;
    } catch (error) {
      throw error;
    }
  };

  const buscarPontoDeHoje = async (
    funcionarioId: string
  ): Promise<RegistroPonto | null> => {
    try {
      const repository = new RegistroPontoRepository(funcionarioId);
      const idDia = gerarIdDoDia(new Date());
      return await repository.buscarId(idDia);
    } catch (error) {
      throw error;
    }
  };

  const listarHistorico = async (
    funcionarioId: string
  ): Promise<RegistroPonto[]> => {
    try {
      const repository = new RegistroPontoRepository(funcionarioId);
      return await repository.listarTodos();
    } catch (error) {
      throw error;
    }
  };

  return { registrarPonto, buscarPontoDeHoje, listarHistorico };
}

export default useRegistroPontoService;