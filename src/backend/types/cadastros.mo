import Common "common";

module {
  public type Timestamp = Common.Timestamp;
  public type Id = Common.Id;

  public type ProdutoStatus = {
    #ativo;
    #inativo;
  };

  public type Produto = {
    id : Id;
    codigo : Text;
    descricao : Text;
    unidade : Text;
    status : ProdutoStatus;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  public type Insumo = {
    id : Id;
    codigo : Text;
    descricao : Text;
    unidade : Text;
    estoqueMinimo : Nat;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  public type Fornecedor = {
    id : Id;
    razaoSocial : Text;
    cnpj : Text;
    contato : Text;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  public type LinhaProducao = {
    id : Id;
    codigo : Text;
    descricao : Text;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  public type Calendario = {
    id : Id;
    nome : Text;
    diasUteis : Nat;
    horasPorDia : Nat;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  public type BomComponente = {
    insumoId : Id;
    quantidade : Nat;
  };

  public type EstruturaBom = {
    id : Id;
    produtoId : Id;
    componentes : [BomComponente];
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  /// Input payloads for create/update (no id/timestamps).
  public type ProdutoInput = {
    codigo : Text;
    descricao : Text;
    unidade : Text;
    status : ProdutoStatus;
  };

  public type InsumoInput = {
    codigo : Text;
    descricao : Text;
    unidade : Text;
    estoqueMinimo : Nat;
  };

  public type FornecedorInput = {
    razaoSocial : Text;
    cnpj : Text;
    contato : Text;
  };

  public type LinhaProducaoInput = {
    codigo : Text;
    descricao : Text;
  };

  public type CalendarioInput = {
    nome : Text;
    diasUteis : Nat;
    horasPorDia : Nat;
  };

  /// Shared state shape for the cadastros domain.
  public type CadastrosState = {
    var nextProdutoId : Nat;
    var nextInsumoId : Nat;
    var nextFornecedorId : Nat;
    var nextLinhaId : Nat;
    var nextCalendarioId : Nat;
    var nextBomId : Nat;
  };
};
