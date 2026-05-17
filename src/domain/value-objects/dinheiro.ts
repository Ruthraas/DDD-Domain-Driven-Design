export class Dinheiro {
  constructor(
    public readonly valor: number,
    public readonly moeda: string
  ) {
    if (valor < 0) {
      throw new Error("Valor nao pode ser negativo")
    }
  }

  somar(outroDinheiro: Dinheiro) {
    if (this.moeda !== outroDinheiro.moeda) {
      throw new Error("Nao da para somar moedas diferentes")
    }

    return new Dinheiro(this.valor + outroDinheiro.valor, this.moeda)
  }
}
