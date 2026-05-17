export class PedidoCriadoEvent {
  public readonly nome = "PedidoCriado"
  public readonly criadoEm = new Date()

  constructor(
    public readonly pedidoId: string,
    public readonly clienteId: string
  ) {}
}
