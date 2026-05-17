import { Pedido } from "../../domain/entities/pedido"
import { Dinheiro } from "../../domain/value-objects/dinheiro"

type CriarPedidoInput = {
  clienteId: string
  itens: {
    produtoId: string
    quantidade: number
    precoUnitario: number
  }[]
}

export class CriarPedidoUseCase {
  execute(input: CriarPedidoInput) {
    if (input.itens.length === 0) {
      throw new Error("Pedido precisa ter pelo menos um item")
    }

    const pedido = new Pedido("pedido-1", input.clienteId)

    for (const item of input.itens) {
      pedido.adicionarItem(
        item.produtoId,
        item.quantidade,
        new Dinheiro(item.precoUnitario, "BRL")
      )
    }

    pedido.confirmar()

    return pedido
  }
}
