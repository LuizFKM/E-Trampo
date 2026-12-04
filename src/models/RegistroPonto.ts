import { Timestamp } from "firebase/firestore";
import BaseModel from "./BaseModel";

export enum StatusPonto {
    Normal = "Normal",
    Atrasado = "Atrasado",
    Falta = "Falta",
}

class RegistroPonto extends BaseModel {
    private dataHora: Date[];
    private status: StatusPonto | null;
    private local: string | null;
    private justificativa: string | null;

    constructor(dados?: any) {
        super(dados);
        // Converte Timestamp do Firestore para Date se necessário
        this.dataHora = Array.isArray(dados?.dataHora)
            ? dados.dataHora.map((item: any) =>
                item?.toDate ? item.toDate() : new Date(item)
            )
            : [];
        this.status = dados?.status || null;
        this.local = dados?.local || null;
        this.justificativa = dados?.justificativa || null;
    }

    adicionarDataHora(data: Date) {
        this.dataHora.push(data);
    }

    setStatus(status: StatusPonto) { this.status = status; }
    setLocal(local: string) { this.local = local; }
    setJustificativa(justificativa: string | null) { this.justificativa = justificativa; }

    getDataHora() { return this.dataHora; }
    getStatus() { return this.status; }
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

    getPrimeiraBatida(): Date | null {
        return this.dataHora[0] ?? null
    }
}

export default RegistroPonto;