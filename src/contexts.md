# Exemplos de Bounded Context

Este arquivo mostra como o mesmo sistema pode ser separado em contextos.

## Contexto de vendas

Aqui o foco e vender.

Conceitos comuns:

- Pedido
- Cliente
- Produto
- Cupom

Regras comuns:

- Pedido precisa ter pelo menos um item.
- Cupom expirado nao pode ser usado.
- Pedido confirmado nao recebe novos itens.

## Contexto de estoque

Aqui o foco e controlar disponibilidade.

Conceitos comuns:

- ProdutoEstoque
- ReservaEstoque
- MovimentacaoEstoque

Regras comuns:

- Produto sem estoque nao pode ser reservado.
- Ao confirmar pedido, o estoque pode ser reservado.
- Ao cancelar pedido, a reserva pode ser liberada.

## Contexto de pagamento

Aqui o foco e cobrar o cliente.

Conceitos comuns:

- Pagamento
- Transacao
- Cartao

Regras comuns:

- Pagamento recusado nao confirma pedido.
- Pagamento aprovado pode gerar um evento.
- Transacao precisa ter valor e metodo de pagamento.
