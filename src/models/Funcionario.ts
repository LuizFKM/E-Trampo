import BaseModel from "./BaseModel";
import BemEstar from "./BemEstar";
import Jornada from "./Jornada";
import RegistroPonto from "./RegistroPonto";

class Funcionario extends BaseModel {
  private nome: string | null;
  private email: string | null;
  private senha: string | null;
  private cpf: string | null;
  private registroPonto: RegistroPonto[] | undefined;
  private bemEstar: BemEstar[] | undefined;
  private jornada: Jornada | undefined;
  private urlImagem: string;

  constructor(dados?: any) {
    super(dados);
    this.nome = dados?.nome || null;
    this.email = dados?.email || null;
    this.senha = dados?.senha || null;
    this.cpf = dados?.cpf || null;
    this.jornada = dados?.jornada
      ? dados.jornada instanceof Jornada
        ? dados.jornada
        : new Jornada(dados.jornada)
      : undefined;
    this.bemEstar = Array.isArray(dados?.bemEstar)
      ? dados.bemEstar.map((b: any) => (b instanceof BemEstar ? b : new BemEstar(b)))
      : undefined;
    this.urlImagem = dados?.urlImagem
  }

  registrarPonto(registroPonto: RegistroPonto) {
    if (!this.registroPonto) {
      this.registroPonto = [];
    }
    this.registroPonto.push(registroPonto);
  }

  registrarBemEstar(bemEstar: BemEstar) {
    if (!this.bemEstar) {
      this.bemEstar = [];
    }
    this.bemEstar.push(bemEstar);
  }

  override toFirestore(): Record<string, any> {
  const dados = super.toFirestore();
  delete dados.id;
  delete dados.senha;
  delete dados.registroPonto;
  delete dados.bemEstar;
  dados.urlImagem = this.urlImagem || null;

  dados.jornada =
    this.jornada && typeof this.jornada.toFirestore === "function"
      ? this.jornada.toFirestore()
      : this.jornada ?? null;

  return dados;
}

  override fromFirestore(snapshot: any, options?: any): Funcionario {
    super.fromFirestore(snapshot, options);
    const dados = snapshot.data(options);
    this.nome = dados?.nome || null;
    this.email = dados?.email || null;
    this.cpf = dados?.cpf || null;
    this.urlImagem = dados?.urlImagem
    this.jornada = dados?.jornada ? new Jornada(dados.jornada) : undefined;
    this.bemEstar = Array.isArray(dados?.bemEstar)
      ? dados.bemEstar.map((b: any) => new BemEstar(b))
      : undefined;
    return this;
  }

  getNome() { return this.nome; }
  getEmail() { return this.email; }
  getSenha() { return this.senha; }
  getCpf() { return this.cpf; }
  getRegistroPonto() { return this.registroPonto; }
  getBemEstar() { return this.bemEstar; }
  getJornada() { return this.jornada; }
  setJornada(jornada: Jornada) { this.jornada = jornada; }
  getUrlImagem(): string { return this.urlImagem; }
}

export default Funcionario;