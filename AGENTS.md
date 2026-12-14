# AGENTS.md --- Sistema de pedidos para cafeteria

Este arquivo orienta agentes de IA e pessoas desenvolvedoras durante a
implementação, manutenção e revisão do projeto. As instruções devem ser
seguidas antes de modificar código.

## 1. Objetivo do projeto

Desenvolver um sistema simples para uma cafeteria, com catálogo de
produtos, cadastro de clientes, sacola de compras e gerenciamento de
pedidos.

O sistema deve permitir que:

-   Clientes sejam cadastrados e consultados.
-   Produtos sejam cadastrados, consultados, editados e
    desativados/excluídos.
-   Clientes adicionem produtos à sacola, alterem quantidades e removam
    itens.
-   A sacola seja convertida em um pedido.
-   Pedidos sejam consultados e gerenciados.

### Fora do escopo

Não implementar:

-   Controle ou contabilização de estoque.
-   Cadastro, edição ou gerenciamento de ingredientes.
-   Receitas ou associação entre produtos e ingredientes.
-   Cálculo de consumo de ingredientes.
-   Baixa ou movimentação de estoque ao criar um pedido.

Não introduzir essas funcionalidades, mesmo que apareçam em referências
antigas, comentários ou trechos de código do projeto.

## 2. Stack tecnológica

Manter a stack definida para o projeto. Não substituir tecnologias nem
adicionar dependências sem uma necessidade concreta e justificada.

  -----------------------------------------------------------------------
  Camada                              Tecnologia
  ----------------------------------- -----------------------------------
  Framework                           Next.js 14+ com App Router

  Linguagem                           JavaScript

  Estilização                         Tailwind CSS

  ORM                                 Prisma

  Banco de dados                      SQLite no desenvolvimento;
                                      PostgreSQL poderá ser usado em
                                      produção

  Validação                           Zod

  Backend                             Server Actions

  Sacola                              Persistência no banco de dados,
                                      associada ao cliente

  Componentes                         shadcn/ui, se já estiver sendo
                                      utilizado no projeto
  -----------------------------------------------------------------------

Respeitar as versões e configurações já existentes no `package.json` e
nos arquivos de configuração. Não atualizar a stack por iniciativa
própria.

## 3. Entidades e regras de negócio

O domínio principal deve conter somente três entidades de negócio:
`Cliente`, `Produto` e `Pedido`.

A sacola é um recurso do fluxo de compra e pode possuir as entidades
auxiliares `Sacola` e `ItemSacola`.

### 3.1 Cliente

Campos mínimos:

-   `id`
-   `nome`
-   `telefone`
-   `criadoEm`

Regras:

-   O nome e o telefone são obrigatórios.
-   O telefone deve identificar o cliente e não deve haver dois clientes
    com o mesmo telefone.
-   O cliente deve poder ser cadastrado, listado, consultado, editado e
    excluído, respeitando os vínculos existentes com pedidos.
-   O acesso do cliente pode continuar simples: identificação por nome e
    telefone, com sessão armazenada em cookie seguro.
-   Não criar autenticação com senha para clientes, a menos que isso
    seja solicitado explicitamente.

### 3.2 Produto

Campos mínimos:

-   `id`
-   `nome`
-   `descricao` (opcional)
-   `preco`
-   `categoria`
-   `ativo`
-   `criadoEm`

Regras:

-   Nome e preço são obrigatórios.
-   O preço deve ser um número válido e não pode ser negativo.
-   Produtos podem ser cadastrados, listados, consultados, editados e
    excluídos ou desativados.
-   Produtos inativos não podem ser adicionados à sacola.
-   Não adicionar campos, tabelas ou regras relacionados a estoque ou
    ingredientes.

### 3.3 Pedido

Um pedido pertence a um cliente e é composto por um ou mais produtos.

Estrutura conceitual:

-   `Pedido`: identifica a compra, o cliente, o total, o status e a data
    de criação.
-   `ItemPedido`: relaciona um pedido a um produto e registra quantidade
    e preço unitário no momento da compra.

Campos mínimos sugeridos para `Pedido`:

-   `id`
-   `clienteId`
-   `total`
-   `status`
-   `formaPagamento` (se a escolha de forma de pagamento fizer parte do
    fluxo definido para a aplicação)
-   `criadoEm`

Campos mínimos sugeridos para `ItemPedido`:

-   `id`
-   `pedidoId`
-   `produtoId`
-   `quantidade`
-   `precoUnitario`

Regras:

-   Um pedido pertence a um único cliente.
-   Um pedido contém um ou mais itens.
-   Cada item referencia um produto e registra a quantidade comprada.
-   O preço unitário deve ser salvo como uma cópia do preço vigente no
    momento da compra. Assim, alterações futuras no preço do produto não
    modificam pedidos antigos.
-   O total deve ser calculado no servidor a partir dos itens e de seus
    preços unitários.
-   Pedidos devem poder ser listados, consultados e ter seus
    dados/status gerenciados.
-   O cancelamento deve ser representado pelo status do pedido. Não
    apagar o histórico de compras sem uma regra explícita que permita
    isso.
-   Não realizar qualquer operação de estoque ao criar, editar ou
    cancelar pedidos.

Os nomes e tipos definitivos dos campos devem respeitar o padrão já
adotado no projeto. Antes de alterar o schema, inspecione o schema atual
e as migrations existentes.

## 4. Sacola de compras

A sacola é uma funcionalidade obrigatória, não um CRUD administrativo
independente.

### Funcionalidades

-   Adicionar um produto ativo à sacola.
-   Exibir os produtos adicionados.
-   Exibir preço unitário, quantidade e subtotal de cada item.
-   Aumentar ou diminuir a quantidade.
-   Remover um item.
-   Calcular e exibir o total.
-   Impedir a finalização de uma sacola vazia.
-   Finalizar a compra e gerar um pedido associado ao cliente.

### Regras

-   Cada cliente deve ter sua própria sacola aberta.
-   A sacola deve persistir entre navegações e atualizações da página.
-   Ao adicionar novamente um produto que já está na sacola, incrementar
    sua quantidade em vez de criar uma linha duplicada, salvo se houver
    uma justificativa de negócio para comportamento diferente.
-   A quantidade deve ser um inteiro positivo.
-   Preços e totais devem ser validados e calculados no servidor. Nunca
    confiar no total enviado pelo navegador.
-   Na finalização, criar o pedido e seus itens a partir dos dados
    persistidos da sacola.
-   A criação do pedido e a finalização da sacola devem ocorrer em uma
    transação do Prisma.
-   Depois da finalização, a sacola deve deixar de estar aberta. Uma
    nova compra deve utilizar uma nova sacola.
-   Não realizar baixa de estoque nem consultar ingredientes durante
    esse processo.

## 5. Funcionalidades obrigatórias

Os três CRUDs devem funcionar de ponta a ponta:

### Clientes

-   Criar cliente.
-   Listar clientes.
-   Visualizar um cliente.
-   Editar cliente.
-   Excluir cliente, quando não houver vínculos que impeçam a operação.

### Produtos

-   Criar produto.
-   Listar produtos.
-   Visualizar um produto.
-   Editar produto.
-   Excluir ou desativar produto.
-   Impedir que produtos inativos sejam adicionados a novas sacolas.

### Pedidos

-   Criar pedido a partir da finalização da sacola.
-   Listar pedidos.
-   Visualizar os detalhes de um pedido, incluindo cliente, produtos,
    quantidades e valores.
-   Atualizar o status do pedido.
-   Cancelar pedido.
-   Preservar os dados históricos dos itens e preços.

A interface deve apresentar feedback para operações bem-sucedidas e
erros. Formulários devem ter estados de carregamento e validação.

## 6. Organização sugerida

Manter a estrutura existente sempre que possível. Caso o projeto ainda
não tenha uma organização definida, utilizar como referência:

``` text
src/
├── app/
│   ├── (public)/
│   │   ├── page.js
│   │   ├── login/
│   │   ├── produtos/
│   │   ├── sacola/
│   │   └── pedidos/
│   ├── (admin)/
│   │   └── admin/
│   │       ├── dashboard/
│   │       ├── clientes/
│   │       ├── produtos/
│   │       └── pedidos/
│   ├── layout.js
│   └── globals.css
├── components/
│   ├── ui/
│   ├── clientes/
│   ├── produtos/
│   ├── pedidos/
│   └── sacola/
├── actions/
│   ├── clientes.js
│   ├── produtos.js
│   ├── pedidos.js
│   └── sacola.js
└── lib/
    ├── prisma.js
    ├── auth.js
    ├── session.js
    └── validations.js

prisma/
├── schema.prisma
├── migrations/
└── seed.js
```

Ajustar extensões e nomes à convenção real do repositório. Não mover
arquivos ou reestruturar pastas sem necessidade.

## 7. Rotas de referência

  Rota                 Acesso        Finalidade
  -------------------- ------------- -------------------------------
  `/`                  Público       Catálogo de produtos
  `/produtos/[id]`     Público       Detalhes do produto
  `/login`             Público       Identificação do cliente
  `/sacola`            Cliente       Visualizar e alterar a sacola
  `/pedidos`           Cliente       Histórico de pedidos
  `/admin/login`       Público       Login do funcionário
  `/admin/dashboard`   Funcionário   Visão geral
  `/admin/clientes`    Funcionário   CRUD de clientes
  `/admin/produtos`    Funcionário   CRUD de produtos
  `/admin/pedidos`     Funcionário   Gerenciamento de pedidos

A autenticação de funcionário deve ser mantida conforme a implementação
existente. Não ampliar o escopo de autenticação sem necessidade.

## 8. Diretrizes de implementação para agentes de IA

Antes de começar qualquer tarefa:

1.  Leia este arquivo e as instruções adicionais dos diretórios
    envolvidos.
2.  Inspecione a estrutura do projeto e os arquivos que serão alterados.
3.  Verifique o schema Prisma, migrations, scripts e dependências
    existentes.
4.  Identifique como a funcionalidade atual se integra ao restante do
    sistema.
5.  Apresente um plano curto para tarefas que envolvam múltiplos
    arquivos ou mudanças de arquitetura.

Durante a implementação:

-   Faça alterações pequenas, coesas e diretamente relacionadas à
    tarefa.
-   Reutilize componentes, funções, validações e padrões já existentes.
-   Prefira Server Components para leitura de dados e Server Actions
    para mutações, respeitando a arquitetura atual.
-   Valide entradas no servidor com Zod.
-   Não confie em valores enviados pelo cliente para preço, total,
    permissões ou identificação do usuário.
-   Use Prisma para acesso ao banco e transações quando uma operação
    envolver múltiplas gravações relacionadas.
-   Trate erros de forma clara, sem expor stack traces, segredos ou
    detalhes internos ao usuário.
-   Atualize ou invalide as rotas afetadas após mutações.
-   Preserve acessibilidade, responsividade e consistência visual.
-   Não introduza bibliotecas, abstrações ou complexidade sem
    necessidade.
-   Não altere funcionalidades fora do escopo da tarefa.
-   Não invente requisitos. Quando uma decisão de negócio não estiver
    definida e afetar a implementação, peça esclarecimento ou registre a
    suposição antes de prosseguir.

Ao finalizar uma tarefa:

1.  Revise o diff e remova alterações acidentais.
2.  Execute as verificações disponíveis no projeto, como lint, build e
    testes.
3.  Corrija erros introduzidos pela alteração.
4.  Informe os arquivos e comportamentos alterados.
5.  Informe quais verificações foram executadas e seus resultados.
6.  Informe explicitamente qualquer pendência ou teste que não pôde ser
    executado.

## 9. Banco de dados e Prisma

-   O schema Prisma deve refletir somente as entidades e relações
    necessárias ao escopo atual.
-   Não manter modelos de ingredientes ou de associação
    produto-ingrediente.
-   Não criar campos de estoque em produtos.
-   Criar migrations para mudanças no schema; não editar migrations
    antigas que já tenham sido aplicadas.
-   Verificar relações e regras de exclusão antes de permitir apagar
    clientes ou produtos vinculados a pedidos.
-   Utilizar transações para finalizar a sacola e criar o pedido com
    seus itens.
-   Manter `.env` e credenciais fora do controle de versão.
-   Não executar comandos destrutivos de banco de dados sem autorização
    explícita.

## 10. Padrão de commits

Todo commit deve seguir exatamente um dos formatos abaixo:

``` text
feat: adiciona funcionalidade x #[numero da issue]
fix: corrige bug y na funcionalidade tal #[numero da issue]
```

Exemplos:

``` text
feat: adiciona CRUD de clientes #12
feat: implementa sacola de compras #18
feat: adiciona gerenciamento de pedidos #21
fix: corrige cálculo do total da sacola #18
fix: impede adicionar produtos inativos à sacola #19
```

Regras:

-   Usar `feat` para novas funcionalidades.
-   Usar `fix` para correções de bugs.
-   Escrever a descrição em português, de forma curta e objetiva.
-   Sempre incluir o número real da issue relacionada.
-   Não inventar número de issue. Se ele não estiver disponível,
    perguntar antes de criar o commit.
-   Um commit deve representar uma alteração coesa; evitar misturar
    funcionalidades sem relação.
-   Não criar commits com mensagens genéricas como `ajustes`,
    `correções` ou `update`.

## 11. Critérios de conclusão do projeto

O escopo mínimo estará concluído quando:

-   [ ] O CRUD de clientes funcionar.
-   [ ] O CRUD de produtos funcionar.
-   [ ] O gerenciamento de pedidos funcionar.
-   [ ] Um cliente puder se identificar usando nome e telefone.
-   [ ] Um cliente puder adicionar produtos à sacola.
-   [ ] A sacola permitir alterar quantidades e remover itens.
-   [ ] O total da sacola for calculado corretamente no servidor.
-   [ ] Uma sacola não puder ser finalizada vazia.
-   [ ] A finalização gerar um pedido com seus respectivos itens.
-   [ ] O pedido preservar os preços praticados no momento da compra.
-   [ ] O histórico de pedidos puder ser consultado.
-   [ ] Não existir funcionalidade de estoque ou ingredientes.
-   [ ] As validações e os tratamentos de erro essenciais estiverem
    implementados.
-   [ ] As verificações disponíveis do projeto forem executadas e os
    resultados registrados.

## 12. Prioridade de desenvolvimento

Seguir esta ordem, salvo se a issue determinar outra sequência:

1.  Inspecionar o projeto e ajustar o schema Prisma ao escopo
    simplificado.
2.  Implementar CRUD de produtos.
3.  Implementar CRUD de clientes e identificação do cliente.
4.  Implementar sacola e suas operações.
5.  Implementar finalização da sacola e criação de pedidos.
6.  Implementar listagem, detalhes e gerenciamento de pedidos.
7.  Revisar validações, estados de interface, erros e responsividade.
8.  Executar lint, build e testes disponíveis.

**Regra central:** mantenha a implementação simples. O objetivo é um
sistema funcional de cadastro de clientes, cadastro de produtos e
gerenciamento de pedidos, com uma boa experiência de sacola. Não
implemente funcionalidades de estoque, ingredientes ou recursos que não
sejam necessários para esse fluxo.
