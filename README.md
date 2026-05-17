# DDD com Node.js

Este repositório tem exemplos simples de DDD usando TypeScript.

A ideia aqui não é criar uma aplicação completa, mas mostrar os principais conceitos de forma prática, como um dev junior poderia começar a organizar o pensamento.

## Domínio

O domínio é o assunto principal do sistema.

Neste exemplo, vamos usar um sistema de compras online.

Alguns conceitos do domínio:

- Cliente
- Pedido
- Produto
- Pagamento
- Entrega
- Cupom

Algumas regras de negócio:

- Um pedido precisa ter pelo menos um item.
- Um pedido confirmado não pode receber novos itens.
- Um pedido cancelado não pode ser confirmado.
- Um endereço precisa ter rua, cidade, estado e CEP.

## Entidades

Entidade é um objeto que tem identidade própria.

Exemplo: `Cliente` e `Pedido`.

Mesmo que o cliente altere o nome ou o email, ele continua sendo o mesmo cliente porque possui um `id`.

```ts
const cliente = new Cliente("cliente-1", "Ana", "ana@email.com", endereco)
```

## Value Objects

Value Object é um objeto que não tem identidade própria.

Ele é definido pelos seus valores.

Exemplo: `Endereco` e `Dinheiro`.

Dois endereços com os mesmos dados podem ser considerados iguais, mesmo sem terem um `id`.

```ts
const endereco = new Endereco(
  "Rua das Flores",
  "123",
  "Sao Paulo",
  "SP",
  "01000-000"
)
```

## Agregados

Agregado é um grupo de objetos do domínio que precisam ser alterados juntos de forma consistente.

Neste exemplo, `Pedido` é a raiz do agregado.

O pedido controla os seus itens. Ou seja, ao invés de mexer diretamente em `ItemPedido`, usamos métodos do próprio `Pedido`.

```ts
pedido.adicionarItem("produto-1", 2, new Dinheiro(50, "BRL"))
pedido.confirmar()
```

## Casos de uso

Caso de uso é uma ação que o sistema executa.

Exemplos:

- Criar pedido
- Confirmar pedido
- Cancelar pedido
- Alterar email do cliente

Neste projeto, temos um caso de uso chamado `CriarPedidoUseCase`.

Ele recebe os dados necessários, aplica as regras e devolve um pedido criado.

## Linguagem ubíqua

Linguagem ubíqua é usar os mesmos nomes que o negócio usa.

Se o negócio fala `Pedido`, `Cliente`, `Pagamento` e `Entrega`, o código também deve usar esses nomes.

Isso evita nomes genéricos como:

- `DataHandler`
- `OrderManager`
- `UserThing`

No DDD, o código precisa conversar bem com o negócio.

## Bounded Context

Bounded Context é uma separação do sistema por contexto.

Um mesmo termo pode ter significados diferentes em áreas diferentes.

Exemplo:

No contexto de vendas, `Produto` pode ter:

- Nome
- Preco
- Descricao

No contexto de estoque, `ProdutoEstoque` pode ter:

- Codigo interno
- Quantidade disponivel
- Localizacao no deposito

Por isso, separar os contextos ajuda a evitar confusão.

## Eventos de domínio

Evento de domínio representa algo importante que aconteceu.

Exemplos:

- PedidoCriado
- PedidoConfirmado
- PedidoCancelado
- PagamentoAprovado

Neste projeto, quando um pedido é criado, um evento `PedidoCriadoEvent` é registrado.

```ts
const eventos = pedido.listarEventos()
```

## Como rodar

Instale as dependências:

```bash
npm install
```

Execute o exemplo:

```bash
npm run dev
```

## Resumo

| Conceito | Explicacao simples |
| --- | --- |
| Dominio | O assunto principal do sistema |
| Entidade | Objeto com identidade |
| Value Object | Objeto definido pelos seus valores |
| Agregado | Grupo de objetos controlado por uma raiz |
| Caso de uso | Acao que o sistema executa |
| Linguagem ubiqua | Mesmos nomes no negocio e no codigo |
| Bounded Context | Separacao do sistema por contexto |
| Evento de dominio | Algo importante que aconteceu |
