import RegistroPonto, { Batida, StatusPonto } from "../models/RegistroPonto";
import Funcionario from "../models/Funcionario";
import Jornada from "../models/Jornada";
import RegistroPontoRepository from "../repositories/RegistroPontoRepository";

const TOLERANCIA_MINUTOS = 10;
const ROTULOS_BATIDA = ["Entrada", "Saída Almoço", "Retorno", "Saída"];

function useRegistroPontoService() {
  const gerarIdDoDia = (data: Date): string => {
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");
    return `${ano}-${mes}-${dia}`;
  };

  const avaliarBatida = (
    dataBatida: Date,
    indiceBatida: number,
    jornada?: Jornada
  ): Batida => {
    const horarios = jornada?.getHorariosPrevistos() ?? [];
    const horarioPrevisto = horarios[indiceBatida];
    const tipo =
      ROTULOS_BATIDA[indiceBatida] ??
      (indiceBatida % 2 === 0 ? "Entrada" : "Saída");

    if (!horarioPrevisto) {
      return { dataHora: dataBatida, status: StatusPonto.Normal, tipo };
    }

    const [horaPrevista, minutoPrevisto] = horarioPrevisto.split(":").map(Number);
    const minutosPrevistos = horaPrevista * 60 + minutoPrevisto;
    const minutosBatida = dataBatida.getHours() * 60 + dataBatida.getMinutes();

    const ehEntrada = indiceBatida % 2 === 0;
    let status = StatusPonto.Normal;

    if (ehEntrada && minutosBatida > minutosPrevistos + TOLERANCIA_MINUTOS) {
      status = StatusPonto.Atrasado;
    } else if (
      !ehEntrada &&
      minutosBatida < minutosPrevistos - TOLERANCIA_MINUTOS
    ) {
      status = StatusPonto.Antecipado;
    }

    return { dataHora: dataBatida, status, tipo };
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

      let registroDoDia = await repository.buscarId(idDia);

      // Descobre qual é o índice desta batida no dia (0, 1, 2 ou 3)
      const indiceBatida = registroDoDia ? registroDoDia.getBatidas().length : 0;

      // Gera o objeto Batida já com { dataHora, status, tipo } avaliados
      const novaBatida = avaliarBatida(
        dataHora,
        indiceBatida,
        funcionario.getJornada()
      );

      if (registroDoDia) {
        registroDoDia.adicionarBatida(novaBatida);
        registroDoDia.setLocal(local);
        if (justificativa) {
          registroDoDia.setJustificativa(justificativa);
        }
      } else {
        registroDoDia = new RegistroPonto({
          id: idDia,
          batidas: [novaBatida],
          local,
          justificativa,
        });

        funcionario.registrarPonto(registroDoDia);
      }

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

  const obterDataDeOntem = (): Date => {
  const ontem = new Date();
  ontem.setDate(ontem.getDate() - 1);
  return ontem;
};

const buscarPontoDeOntem = async (
  funcionarioId: string
): Promise<RegistroPonto | null> => {
  try {
    const repository = new RegistroPontoRepository(funcionarioId);
    const idOntem = gerarIdDoDia(obterDataDeOntem());
    return await repository.buscarId(idOntem);
  } catch (error) {
    throw error;
  }
};

  return { registrarPonto, buscarPontoDeHoje, listarHistorico, buscarPontoDeOntem };
}

export default useRegistroPontoService;