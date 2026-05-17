export class Endereco {
  constructor(
    public readonly rua: string,
    public readonly numero: string,
    public readonly cidade: string,
    public readonly estado: string,
    public readonly cep: string
  ) {
    if (!rua || !numero || !cidade || !estado || !cep) {
      throw new Error("Endereco precisa estar completo")
    }
  }
}
