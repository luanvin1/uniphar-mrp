import Map "mo:core/Map";
import Result "mo:core/Result";
import Time "mo:core/Time";
import Types "../types/cadastros";

module {
  public type State = {
    produtos : Map.Map<Types.Id, Types.Produto>;
    insumos : Map.Map<Types.Id, Types.Insumo>;
    fornecedores : Map.Map<Types.Id, Types.Fornecedor>;
    linhas : Map.Map<Types.Id, Types.LinhaProducao>;
    calendarios : Map.Map<Types.Id, Types.Calendario>;
    boms : Map.Map<Types.Id, Types.EstruturaBom>;
    counters : Types.CadastrosState;
  };

  func isBlank(text : Text) : Bool {
    text.trim(#predicate(func c = c == ' ' or c == '\t' or c == '\n' or c == '\r')).size() == 0;
  };

  func codigoTakenProduto(state : State, codigo : Text, exceptId : ?Types.Id) : Bool {
    state.produtos.values().any(func p = p.codigo == codigo and (switch (exceptId) { case (?id) p.id != id; case null true }));
  };

  func codigoTakenInsumo(state : State, codigo : Text, exceptId : ?Types.Id) : Bool {
    state.insumos.values().any(func i = i.codigo == codigo and (switch (exceptId) { case (?id) i.id != id; case null true }));
  };

  func codigoTakenLinha(state : State, codigo : Text, exceptId : ?Types.Id) : Bool {
    state.linhas.values().any(func l = l.codigo == codigo and (switch (exceptId) { case (?id) l.id != id; case null true }));
  };

  // ---- Produtos ----
  public func listProdutos(state : State) : [Types.Produto] {
    state.produtos.values().toArray();
  };

  public func createProduto(state : State, input : Types.ProdutoInput) : Result.Result<Types.Produto, Text> {
    if (isBlank(input.codigo)) { return #err("Informe o código do produto") };
    if (isBlank(input.descricao)) { return #err("Informe a descrição do produto") };
    if (isBlank(input.unidade)) { return #err("Informe a unidade do produto") };
    if (codigoTakenProduto(state, input.codigo, null)) {
      return #err("Já existe um produto com este código");
    };
    let now = Time.now();
    let id = state.counters.nextProdutoId;
    state.counters.nextProdutoId := id + 1;
    let produto : Types.Produto = {
      id;
      codigo = input.codigo;
      descricao = input.descricao;
      unidade = input.unidade;
      status = input.status;
      createdAt = now;
      updatedAt = now;
    };
    state.produtos.add(id, produto);
    #ok(produto);
  };

  public func updateProduto(state : State, id : Types.Id, input : Types.ProdutoInput) : Result.Result<Types.Produto, Text> {
    switch (state.produtos.get(id)) {
      case null { #err("Produto não encontrado") };
      case (?existing) {
        if (isBlank(input.codigo)) { return #err("Informe o código do produto") };
        if (isBlank(input.descricao)) { return #err("Informe a descrição do produto") };
        if (isBlank(input.unidade)) { return #err("Informe a unidade do produto") };
        if (codigoTakenProduto(state, input.codigo, ?id)) {
          return #err("Já existe um produto com este código");
        };
        let updated : Types.Produto = {
          existing with
          codigo = input.codigo;
          descricao = input.descricao;
          unidade = input.unidade;
          status = input.status;
          updatedAt = Time.now();
        };
        state.produtos.add(id, updated);
        #ok(updated);
      };
    };
  };

  public func deleteProduto(state : State, id : Types.Id) : Result.Result<(), Text> {
    switch (state.produtos.get(id)) {
      case null { #err("Produto não encontrado") };
      case (?_) {
        state.produtos.remove(id);
        // Remove any BOM attached to this product.
        let bomIds = state.boms.values().filter(func b = b.produtoId == id).map(func b = b.id).toArray();
        for (bomId in bomIds.values()) {
          state.boms.remove(bomId);
        };
        #ok(());
      };
    };
  };

  // ---- Insumos ----
  public func listInsumos(state : State) : [Types.Insumo] {
    state.insumos.values().toArray();
  };

  public func createInsumo(state : State, input : Types.InsumoInput) : Result.Result<Types.Insumo, Text> {
    if (isBlank(input.codigo)) { return #err("Informe o código do insumo") };
    if (isBlank(input.descricao)) { return #err("Informe a descrição do insumo") };
    if (isBlank(input.unidade)) { return #err("Informe a unidade do insumo") };
    if (codigoTakenInsumo(state, input.codigo, null)) {
      return #err("Já existe um insumo com este código");
    };
    let now = Time.now();
    let id = state.counters.nextInsumoId;
    state.counters.nextInsumoId := id + 1;
    let insumo : Types.Insumo = {
      id;
      codigo = input.codigo;
      descricao = input.descricao;
      unidade = input.unidade;
      estoqueMinimo = input.estoqueMinimo;
      createdAt = now;
      updatedAt = now;
    };
    state.insumos.add(id, insumo);
    #ok(insumo);
  };

  public func updateInsumo(state : State, id : Types.Id, input : Types.InsumoInput) : Result.Result<Types.Insumo, Text> {
    switch (state.insumos.get(id)) {
      case null { #err("Insumo não encontrado") };
      case (?existing) {
        if (isBlank(input.codigo)) { return #err("Informe o código do insumo") };
        if (isBlank(input.descricao)) { return #err("Informe a descrição do insumo") };
        if (isBlank(input.unidade)) { return #err("Informe a unidade do insumo") };
        if (codigoTakenInsumo(state, input.codigo, ?id)) {
          return #err("Já existe um insumo com este código");
        };
        let updated : Types.Insumo = {
          existing with
          codigo = input.codigo;
          descricao = input.descricao;
          unidade = input.unidade;
          estoqueMinimo = input.estoqueMinimo;
          updatedAt = Time.now();
        };
        state.insumos.add(id, updated);
        #ok(updated);
      };
    };
  };

  public func deleteInsumo(state : State, id : Types.Id) : Result.Result<(), Text> {
    switch (state.insumos.get(id)) {
      case null { #err("Insumo não encontrado") };
      case (?_) {
        state.insumos.remove(id);
        #ok(());
      };
    };
  };

  // ---- Fornecedores ----
  public func listFornecedores(state : State) : [Types.Fornecedor] {
    state.fornecedores.values().toArray();
  };

  public func createFornecedor(state : State, input : Types.FornecedorInput) : Result.Result<Types.Fornecedor, Text> {
    if (isBlank(input.razaoSocial)) { return #err("Informe a razão social do fornecedor") };
    if (isBlank(input.cnpj)) { return #err("Informe o CNPJ do fornecedor") };
    let now = Time.now();
    let id = state.counters.nextFornecedorId;
    state.counters.nextFornecedorId := id + 1;
    let fornecedor : Types.Fornecedor = {
      id;
      razaoSocial = input.razaoSocial;
      cnpj = input.cnpj;
      contato = input.contato;
      createdAt = now;
      updatedAt = now;
    };
    state.fornecedores.add(id, fornecedor);
    #ok(fornecedor);
  };

  public func updateFornecedor(state : State, id : Types.Id, input : Types.FornecedorInput) : Result.Result<Types.Fornecedor, Text> {
    switch (state.fornecedores.get(id)) {
      case null { #err("Fornecedor não encontrado") };
      case (?existing) {
        if (isBlank(input.razaoSocial)) { return #err("Informe a razão social do fornecedor") };
        if (isBlank(input.cnpj)) { return #err("Informe o CNPJ do fornecedor") };
        let updated : Types.Fornecedor = {
          existing with
          razaoSocial = input.razaoSocial;
          cnpj = input.cnpj;
          contato = input.contato;
          updatedAt = Time.now();
        };
        state.fornecedores.add(id, updated);
        #ok(updated);
      };
    };
  };

  public func deleteFornecedor(state : State, id : Types.Id) : Result.Result<(), Text> {
    switch (state.fornecedores.get(id)) {
      case null { #err("Fornecedor não encontrado") };
      case (?_) {
        state.fornecedores.remove(id);
        #ok(());
      };
    };
  };

  // ---- Linhas de produção ----
  public func listLinhas(state : State) : [Types.LinhaProducao] {
    state.linhas.values().toArray();
  };

  public func createLinha(state : State, input : Types.LinhaProducaoInput) : Result.Result<Types.LinhaProducao, Text> {
    if (isBlank(input.codigo)) { return #err("Informe o código da linha de produção") };
    if (isBlank(input.descricao)) { return #err("Informe a descrição da linha de produção") };
    if (codigoTakenLinha(state, input.codigo, null)) {
      return #err("Já existe uma linha de produção com este código");
    };
    let now = Time.now();
    let id = state.counters.nextLinhaId;
    state.counters.nextLinhaId := id + 1;
    let linha : Types.LinhaProducao = {
      id;
      codigo = input.codigo;
      descricao = input.descricao;
      createdAt = now;
      updatedAt = now;
    };
    state.linhas.add(id, linha);
    #ok(linha);
  };

  public func updateLinha(state : State, id : Types.Id, input : Types.LinhaProducaoInput) : Result.Result<Types.LinhaProducao, Text> {
    switch (state.linhas.get(id)) {
      case null { #err("Linha de produção não encontrada") };
      case (?existing) {
        if (isBlank(input.codigo)) { return #err("Informe o código da linha de produção") };
        if (isBlank(input.descricao)) { return #err("Informe a descrição da linha de produção") };
        if (codigoTakenLinha(state, input.codigo, ?id)) {
          return #err("Já existe uma linha de produção com este código");
        };
        let updated : Types.LinhaProducao = {
          existing with
          codigo = input.codigo;
          descricao = input.descricao;
          updatedAt = Time.now();
        };
        state.linhas.add(id, updated);
        #ok(updated);
      };
    };
  };

  public func deleteLinha(state : State, id : Types.Id) : Result.Result<(), Text> {
    switch (state.linhas.get(id)) {
      case null { #err("Linha de produção não encontrada") };
      case (?_) {
        state.linhas.remove(id);
        #ok(());
      };
    };
  };

  // ---- Calendários ----
  public func listCalendarios(state : State) : [Types.Calendario] {
    state.calendarios.values().toArray();
  };

  public func createCalendario(state : State, input : Types.CalendarioInput) : Result.Result<Types.Calendario, Text> {
    if (isBlank(input.nome)) { return #err("Informe o nome do calendário") };
    if (input.diasUteis == 0) { return #err("Informe os dias úteis do calendário") };
    if (input.horasPorDia == 0) { return #err("Informe as horas por dia do calendário") };
    let now = Time.now();
    let id = state.counters.nextCalendarioId;
    state.counters.nextCalendarioId := id + 1;
    let calendario : Types.Calendario = {
      id;
      nome = input.nome;
      diasUteis = input.diasUteis;
      horasPorDia = input.horasPorDia;
      createdAt = now;
      updatedAt = now;
    };
    state.calendarios.add(id, calendario);
    #ok(calendario);
  };

  public func updateCalendario(state : State, id : Types.Id, input : Types.CalendarioInput) : Result.Result<Types.Calendario, Text> {
    switch (state.calendarios.get(id)) {
      case null { #err("Calendário não encontrado") };
      case (?existing) {
        if (isBlank(input.nome)) { return #err("Informe o nome do calendário") };
        if (input.diasUteis == 0) { return #err("Informe os dias úteis do calendário") };
        if (input.horasPorDia == 0) { return #err("Informe as horas por dia do calendário") };
        let updated : Types.Calendario = {
          existing with
          nome = input.nome;
          diasUteis = input.diasUteis;
          horasPorDia = input.horasPorDia;
          updatedAt = Time.now();
        };
        state.calendarios.add(id, updated);
        #ok(updated);
      };
    };
  };

  public func deleteCalendario(state : State, id : Types.Id) : Result.Result<(), Text> {
    switch (state.calendarios.get(id)) {
      case null { #err("Calendário não encontrado") };
      case (?_) {
        state.calendarios.remove(id);
        #ok(());
      };
    };
  };

  // ---- Estruturas BOM ----
  public func listBoms(state : State) : [Types.EstruturaBom] {
    state.boms.values().toArray();
  };

  public func getBom(state : State, produtoId : Types.Id) : ?Types.EstruturaBom {
    state.boms.values().find(func b = b.produtoId == produtoId);
  };

  public func saveBom(state : State, produtoId : Types.Id, componentes : [Types.BomComponente]) : Result.Result<Types.EstruturaBom, Text> {
    if (state.produtos.get(produtoId) == null) {
      return #err("Produto não encontrado");
    };
    if (componentes.size() == 0) {
      return #err("Adicione ao menos um componente à estrutura");
    };
    for (componente in componentes.values()) {
      if (state.insumos.get(componente.insumoId) == null) {
        return #err("Insumo não encontrado na estrutura");
      };
      if (componente.quantidade == 0) {
        return #err("A quantidade de cada componente deve ser maior que zero");
      };
    };
    let now = Time.now();
    switch (state.boms.values().find(func b = b.produtoId == produtoId)) {
      case (?existing) {
        let updated : Types.EstruturaBom = {
          existing with
          componentes;
          updatedAt = now;
        };
        state.boms.add(existing.id, updated);
        #ok(updated);
      };
      case null {
        let id = state.counters.nextBomId;
        state.counters.nextBomId := id + 1;
        let bom : Types.EstruturaBom = {
          id;
          produtoId;
          componentes;
          createdAt = now;
          updatedAt = now;
        };
        state.boms.add(id, bom);
        #ok(bom);
      };
    };
  };

  public func deleteBom(state : State, produtoId : Types.Id) : Result.Result<(), Text> {
    switch (state.boms.values().find(func b = b.produtoId == produtoId)) {
      case null { #err("Estrutura não encontrada para este produto") };
      case (?existing) {
        state.boms.remove(existing.id);
        #ok(());
      };
    };
  };
};
