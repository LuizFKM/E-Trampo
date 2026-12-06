import BaseModel from "./BaseModel";

export enum NivelHumor {
  muitoBaixo = 1,
  baixo = 2,
  medio = 3,
  alto = 4,
  muitoAlto = 5,
}

export enum NivelDisposicao {
  muitoBaixo = 1,
  baixo = 2,
  medio = 3,
  alto = 4,
  muitoAlto = 5,
}

export enum NivelEstresse {
  muitoBaixo = 1,
  baixo = 2,
  medio = 3,
  alto = 4,
  muitoAlto = 5,
}

class BemEstar extends BaseModel {
  private dataRegistro: Date | null;
  private nivelHumor: NivelHumor | null;
  private nivelDisposicao: NivelDisposicao | null;
  private nivelEstresse: NivelEstresse | null;

  constructor(dados?: any) {
    super(dados);
    this.dataRegistro = dados?.dataRegistro?.toDate
      ? dados.dataRegistro.toDate()
      : dados?.dataRegistro || null;
    this.nivelHumor = dados?.nivelHumor || null;
    this.nivelDisposicao = dados?.nivelDisposicao || null;
    this.nivelEstresse = dados?.nivelEstresse || null;
  }

  override toFirestore(): any {
    const dados = super.toFirestore();
    delete dados.id;
    return dados;
  }

  override fromFirestore(snapshot: any, options?: any): BemEstar {
  const data = snapshot.data(options);
  return new BemEstar({
    id: snapshot.id,
    ...data,
  });
}

  getDataRegistro() {
    return this.dataRegistro;
  }
  getNivelHumor() {
    return this.nivelHumor;
  }
  getNivelDisposicao() {
    return this.nivelDisposicao;
  }
  getNivelEstresse() {
    return this.nivelEstresse;
  }
}

export default BemEstar;