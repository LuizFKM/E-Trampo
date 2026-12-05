import { Timestamp } from "firebase/firestore";
import BaseModel from "./BaseModel";

export enum StatusPonto {
    Normal = "Normal",
    Atrasado = "Atrasado",
    Falta = "Falta",
    Antecipado = "Antecipado"
}

export interface Batida {
  dataHora: Date;
  status: StatusPonto;
  tipo: string;
}

class RegistroPonto extends BaseModel {
    private batidas: Batida[];
    private local: string | null;
    private justificativa: string | null;

    constructor(dados?: any) {
        super(dados);
        this.batidas = Array.isArray(dados?.batidas) ? dados.batidas.map((b: any) => ({ 
          dataHora: b?.dataHora?.toDate ? b.dataHora.toDate() : new Date(b.dataHora),
          status: b.status || StatusPonto.Normal,
          tipo: b.tipo || "Entrada",
        }))
      : [];
        this.local = dados?.local || null;
        this.justificativa = dados?.justificativa || null;
    }

    adicionarBatida(batida: Batida) {
    this.batidas.push(batida);
  }

    setLocal(local: string) { this.local = local; }
    setJustificativa(justificativa: string | null) { this.justificativa = justificativa; }

    getBatidas() { return this.batidas; }
    getLocal() { return this.local; }
    getJustificativa() { return this.justificativa; }

    override toFirestore(): any {
        const dados = super.toFirestore();
        delete dados.id;
        return dados;
    }

    override fromFirestore(snapshot: any, options?: any): RegistroPonto {
        const data = snapshot.data(options);
        return new RegistroPonto({
            id: snapshot.id,
            ...data,
        });
    }
}

export default RegistroPonto;