import { CriarPedidoUseCase } from "./application/use-cases/criar-pedido-use-case"
import { Cliente } from "./domain/entities/cliente"
import { Endereco } from "./domain/value-objects/endereco"

const endereco = new Endereco(
  "Rua das Flores",
  "123",
  "Sao Paulo",
  "SP",
  "01000-000"
)

const cliente = new Cliente("cliente-1", "Ana", "ana@email.com", endereco)

const criarPedidoUseCase = new CriarPedidoUseCase()

const pedido = criarPedidoUseCase.execute({
  clienteId: cliente.id,
  itens: [
    {
      produtoId: "produto-1",
      quantidade: 2,
      precoUnitario: 50
    },
    {
      produtoId: "produto-2",
      quantidade: 1,
      precoUnitario: 30
    }
  ]
})

console.log("Cliente:", cliente.nome)
console.log("Status do pedido:", pedido.obterStatus())
console.log("Total do pedido:", pedido.total())
console.log("Eventos:", pedido.listarEventos())
