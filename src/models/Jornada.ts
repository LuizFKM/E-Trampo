import BaseModel from "./BaseModel";

enum TipoEscala {
    DozePorTrinaESeis = "12x36",
    QuarentaSemanais = "40h Semanais",
}

enum Turno{
    Diurno = "Diurno",
    Noturno = "Noturno",
}

class Jornada extends BaseModel{
    private turno: Turno | null;
    private tipoEscala: TipoEscala | null;
    private horasDiarias: number | null;

    constructor(dados?:any){
        super(dados);
        this.turno = dados?.turno || null;
        this.tipoEscala = dados?.tipoEscala || null;
        this.horasDiarias = dados?.horasDiarias || null;
    }

    getTurno(){
        return this.turno;
    }
    getTipoEscala(){
        return this.tipoEscala;
    }
    getHorasDiarias(){
        return this.horasDiarias;
    }
}

export default Jornada;