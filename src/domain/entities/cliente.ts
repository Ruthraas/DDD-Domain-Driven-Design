import { Endereco } from "../value-objects/endereco"

export class Cliente {
  constructor(
    public readonly id: string,
    public nome: string,
    public email: string,
    public endereco: Endereco
  ) {}

  alterarEmail(novoEmail: string) {
    if (!novoEmail.includes("@")) {
      throw new Error("Email invalido")
    }

    this.email = novoEmail
  }
}
