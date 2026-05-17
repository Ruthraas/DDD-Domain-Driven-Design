import { Dinheiro } from "../value-objects/dinheiro"

export class ItemPedido {
  constructor(
    public readonly produtoId: string,
    public readonly quantidade: number,
    public readonly precoUnitario: Dinheiro
  ) {
    if (quantidade <= 0) {
      throw new Error("Quantidade precisa ser maior que zero")
    }
  }

  subtotal() {
    return new Dinheiro(
      this.precoUnitario.valor * this.quantidade,
      this.precoUnitario.moeda
    )
  }
}
