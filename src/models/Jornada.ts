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
  private horariosPrevistos: string[];

  constructor(dados?: any) {
    super(dados);
    this.turno = dados?.turno || null;
    this.tipoEscala = dados?.tipoEscala || null;
    this.horasDiarias = dados?.horasDiarias ?? null;
    this.horariosPrevistos = Array.isArray(dados?.horariosPrevistos)
      ? dados.horariosPrevistos
      : ["08:00", "12:00", "13:00", "17:00"];
  }

  getTurno() {
    return this.turno;
  }

  getTipoEscala() {
    return this.tipoEscala;
  }

  getHorasDiarias() {
    return this.horasDiarias;
  }

  getHorariosPrevistos() {
    return this.horariosPrevistos;
  }

  override toFirestore(): Record<string, any> {
    return {
      turno: this.turno,
      tipoEscala: this.tipoEscala,
      horasDiarias: this.horasDiarias,
      horariosPrevistos: this.horariosPrevistos,
    };
  }

  override fromFirestore(snapshot: any, options?: any): Jornada {
    const data = snapshot.data(options);
    return new Jornada({
      id: snapshot.id,
      ...data,
    });
  }
}

export default Jornada;