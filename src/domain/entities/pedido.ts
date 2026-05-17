import { PedidoCriadoEvent } from "../events/pedido-criado-event"
import { Dinheiro } from "../value-objects/dinheiro"
import { ItemPedido } from "./item-pedido"

type StatusPedido = "pendente" | "confirmado" | "cancelado"

export class Pedido {
  private itens: ItemPedido[] = []
  private eventos: PedidoCriadoEvent[] = []
  private status: StatusPedido = "pendente"

  constructor(
    public readonly id: string,
    public readonly clienteId: string
  ) {
    this.eventos.push(new PedidoCriadoEvent(id, clienteId))
  }

  adicionarItem(produtoId: string, quantidade: number, precoUnitario: Dinheiro) {
    if (this.status !== "pendente") {
      throw new Error("So da para adicionar item em pedido pendente")
    }

    const item = new ItemPedido(produtoId, quantidade, precoUnitario)

    this.itens.push(item)
  }

  confirmar() {
    if (this.status === "cancelado") {
      throw new Error("Pedido cancelado nao pode ser confirmado")
    }

    if (this.itens.length === 0) {
      throw new Error("Pedido precisa ter pelo menos um item")
    }

    this.status = "confirmado"
  }

  cancelar() {
    if (this.status === "confirmado") {
      throw new Error("Pedido confirmado nao pode ser cancelado nesse exemplo")
    }

    this.status = "cancelado"
  }

  total() {
    return this.itens.reduce(
      (total, item) => total.somar(item.subtotal()),
      new Dinheiro(0, "BRL")
    )
  }

  listarItens() {
    return [...this.itens]
  }

  listarEventos() {
    return [...this.eventos]
  }

  obterStatus() {
    return this.status
  }
}
