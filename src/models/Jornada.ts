import BaseModel from "./BaseModel";

export enum TipoEscala {
  DozePorTrinaESeis = "12x36",
  QuarentaSemanais = "40h Semanais",
}

export enum Turno {
  Diurno = "Diurno",
  Noturno = "Noturno",
}

class Jornada extends BaseModel {
  private turno: Turno | null;
  private tipoEscala: TipoEscala | null;
  private horasDiarias: number | null;
  private horarioEntrada: string | null;
  private horarioSaida: string | null;  

  constructor(dados?: any) {
    super(dados);
    this.turno = dados?.turno || null;
    this.tipoEscala = dados?.tipoEscala || null;
    this.horasDiarias = dados?.horasDiarias || null;
    this.horarioEntrada = dados?.horarioEntrada || "08:00";
    this.horarioSaida = dados?.horarioSaida || "17:00";
  }

  getTurno() { return this.turno; }
  getTipoEscala() { return this.tipoEscala; }
  getHorasDiarias() { return this.horasDiarias; }
  getHorarioEntrada() { return this.horarioEntrada; }
  getHorarioSaida() { return this.horarioSaida; }
}

export default Jornada;