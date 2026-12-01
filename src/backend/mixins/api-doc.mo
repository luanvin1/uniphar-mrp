mixin () {
  public query func getApiDoc() : async Text {
    "# UNIPHAR MRP — Backend API\n" #
    "\n" #
    "Backend do módulo **Cadastros mestres** do UNIPHAR MRP, um sistema de gestão industrial (ERP/MRP). Expõe o cadastro de produtos, insumos, estruturas BOM, fornecedores, linhas de produção e calendários, além do controle de acesso interno por aprovação de administrador.\n" #
    "\n" #
    "## Autenticação\n" #
    "\n" #
    "A autenticação é feita com **Internet Identity**. O frontend fixa uma *derivation origin* publicada em `/.well-known/ii-derivation-origin`; um agente que já possui a autorização de Internet Identity do usuário deriva o principal correto por app contra essa origem (por exemplo `icp identity link web <nome> --app <host>`). Essa delegação age com a autoridade total do usuário neste app até expirar.\n" #
    "\n" #
    "Chamadas anônimas são tratadas como visitantes e não acessam dados da empresa.\n" #
    "\n" #
    "## Autorização e registro\n" #
    "\n" #
    "O acesso é restrito à equipe interna. O registro acontece apenas quando o usuário entra pelo frontend do app:\n" #
    "\n" #
    "1. O primeiro chamador de `getMyAccess()` torna-se **administrador**, já aprovado, com departamento \"Diretoria Industrial\".\n" #
    "2. Todo chamador seguinte começa com status `#pending` e departamento vazio.\n" #
    "3. Um administrador aprova com `approveAccess(target, department)` ou rejeita com `rejectAccess(target)`.\n" #
    "\n" #
    "Um principal que nunca entrou pelo frontend está **não registrado**, mesmo que pertença ao dono do app. Um principal derivado contra outra origem é diferente do principal registrado pelo frontend.\n" #
    "\n" #
    "Endpoints de cadastros exigem status `#approved`; caso contrário a chamada falha com o trap `Acesso negado: apenas usuários aprovados podem acessar este recurso`. Endpoints administrativos (`listAccessRequests`, `approveAccess`, `rejectAccess`) exigem papel `#admin`; caso contrário falham com `Acesso negado: apenas administradores podem executar esta ação`.\n" #
    "\n" #
    "## Métodos\n" #
    "\n" #
    "### Acesso\n" #
    "- `getMyAccess() : AccessInfo` (update) — cria o registro do chamador na primeira chamada e retorna seu `AccessInfo`.\n" #
    "- `listAccessRequests() : [AccessRecord]` (query, admin) — todos os registros, mais recentes primeiro.\n" #
    "- `approveAccess(target : Principal, department : Text)` (update, admin) — aprova o principal com um departamento da lista fixa.\n" #
    "- `rejectAccess(target : Principal)` (update, admin) — marca o principal como `#rejected`.\n" #
    "- `listDepartments() : [Text]` (query) — departamentos válidos: Vendas, PCP, Produção, Qualidade, Suprimentos, Diretoria Industrial.\n" #
    "\n" #
    "### Produtos\n" #
    "- `listProdutos() : [Produto]` (query, aprovado)\n" #
    "- `createProduto(input : ProdutoInput) : Result<Produto, Text>` (update, aprovado)\n" #
    "- `updateProduto(id : Nat, input : ProdutoInput) : Result<Produto, Text>` (update, aprovado)\n" #
    "- `deleteProduto(id : Nat) : Result<(), Text>` (update, aprovado) — remove também a estrutura BOM do produto.\n" #
    "\n" #
    "### Insumos\n" #
    "- `listInsumos() : [Insumo]` (query, aprovado)\n" #
    "- `createInsumo(input : InsumoInput) : Result<Insumo, Text>` (update, aprovado)\n" #
    "- `updateInsumo(id : Nat, input : InsumoInput) : Result<Insumo, Text>` (update, aprovado)\n" #
    "- `deleteInsumo(id : Nat) : Result<(), Text>` (update, aprovado)\n" #
    "\n" #
    "### Fornecedores\n" #
    "- `listFornecedores() : [Fornecedor]` (query, aprovado)\n" #
    "- `createFornecedor(input : FornecedorInput) : Result<Fornecedor, Text>` (update, aprovado)\n" #
    "- `updateFornecedor(id : Nat, input : FornecedorInput) : Result<Fornecedor, Text>` (update, aprovado)\n" #
    "- `deleteFornecedor(id : Nat) : Result<(), Text>` (update, aprovado)\n" #
    "\n" #
    "### Linhas de produção\n" #
    "- `listLinhas() : [LinhaProducao]` (query, aprovado)\n" #
    "- `createLinha(input : LinhaProducaoInput) : Result<LinhaProducao, Text>` (update, aprovado)\n" #
    "- `updateLinha(id : Nat, input : LinhaProducaoInput) : Result<LinhaProducao, Text>` (update, aprovado)\n" #
    "- `deleteLinha(id : Nat) : Result<(), Text>` (update, aprovado)\n" #
    "\n" #
    "### Calendários\n" #
    "- `listCalendarios() : [Calendario]` (query, aprovado)\n" #
    "- `createCalendario(input : CalendarioInput) : Result<Calendario, Text>` (update, aprovado)\n" #
    "- `updateCalendario(id : Nat, input : CalendarioInput) : Result<Calendario, Text>` (update, aprovado)\n" #
    "- `deleteCalendario(id : Nat) : Result<(), Text>` (update, aprovado)\n" #
    "\n" #
    "### Estruturas BOM\n" #
    "- `listBoms() : [EstruturaBom]` (query, aprovado)\n" #
    "- `getBom(produtoId : Nat) : ?EstruturaBom` (query, aprovado) — `null` quando o produto não tem estrutura.\n" #
    "- `saveBom(produtoId : Nat, componentes : [BomComponente]) : Result<EstruturaBom, Text>` (update, aprovado) — cria ou substitui a estrutura do produto (uma por produto).\n" #
    "- `deleteBom(produtoId : Nat) : Result<(), Text>` (update, aprovado)\n" #
    "\n" #
    "## Unidades e codificação\n" #
    "\n" #
    "- `Timestamp` é `Int` em **nanossegundos** (de `Time.now()`), assinado.\n" #
    "- `Id` é `Nat` monotônico por entidade.\n" #
    "- `Principal` é o principal de Internet Identity do usuário.\n" #
    "- `status` de produto é o variant `#ativo` / `#inativo`.\n" #
    "- `status` de acesso é `#pending` / `#approved` / `#rejected`; `role` é `#admin` / `#user`.\n" #
    "- `estoqueMinimo`, `diasUteis`, `horasPorDia` e `quantidade` são `Nat` (não negativos).\n" #
    "- `componentes` é uma lista de `{ insumoId : Nat; quantidade : Nat }`.\n" #
    "\n" #
    "## Ciclo de vida e polling\n" #
    "\n" #
    "- O registro de acesso nasce `#pending`; passa a `#approved` ou `#rejected` por ação de um administrador. Um usuário rejeitado não volta a `#pending` sozinho; um administrador pode reaprová-lo.\n" #
    "- O frontend deve consultar `getMyAccess()` para descobrir o status e liberar as telas de Cadastros apenas quando `status == #approved`.\n" #
    "- As listas são queries e podem ser reconsultadas livremente após cada mutação.\n" #
    "\n" #
    "## Segurança de retry e idempotência\n" #
    "\n" #
    "- `create*` **não é idempotente**: repetir a chamada cria um novo registro. Códigos de produto, insumo e linha são únicos; uma segunda criação com o mesmo código retorna `#err`.\n" #
    "- `update*` e `saveBom` são idempotentes para o mesmo payload (sobrescrevem o registro existente).\n" #
    "- `delete*` retorna `#err` quando o registro já não existe.\n" #
    "- `approveAccess` é idempotente; `rejectAccess` falha se o registro não existir.\n" #
    "\n" #
    "## Erros e armadilhas\n" #
    "\n" #
    "- Falhas de validação retornam `Result<_, Text>` com mensagens em português (por exemplo \"Informe o código do produto\", \"Já existe um produto com este código\", \"Produto não encontrado\").\n" #
    "- Falhas de autorização são **traps** (rejeições), não `Result`.\n" #
    "- `saveBom` exige ao menos um componente, quantidades maiores que zero e insumos existentes.\n" #
    "- `approveAccess` exige um departamento da lista fixa; caso contrário falha com \"Departamento inválido\".\n" #
    "- Excluir um produto remove também sua estrutura BOM.\n" #
    "- O sistema começa vazio: não há dados de demonstração."
  };
};
