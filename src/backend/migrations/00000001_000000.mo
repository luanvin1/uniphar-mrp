import Map "mo:core/Map";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";

module {
  // ---- Old state (fresh install: empty actor) ----
  type OldActor = {};

  // ---- New state types (inlined; no project imports allowed) ----
  type Timestamp = Int;
  type Id = Nat;

  type AccessStatus = { #pending; #approved; #rejected };
  type AppRole = { #admin; #user };

  type AccessRecord = {
    principal : Principal;
    displayName : ?Text;
    department : Text;
    status : AccessStatus;
    role : AppRole;
    createdAt : Timestamp;
    approvedAt : ?Timestamp;
  };

  type ProdutoStatus = { #ativo; #inativo };

  type Produto = {
    id : Id;
    codigo : Text;
    descricao : Text;
    unidade : Text;
    status : ProdutoStatus;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  type Insumo = {
    id : Id;
    codigo : Text;
    descricao : Text;
    unidade : Text;
    estoqueMinimo : Nat;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  type Fornecedor = {
    id : Id;
    razaoSocial : Text;
    cnpj : Text;
    contato : Text;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  type LinhaProducao = {
    id : Id;
    codigo : Text;
    descricao : Text;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  type Calendario = {
    id : Id;
    nome : Text;
    diasUteis : Nat;
    horasPorDia : Nat;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  type BomComponente = { insumoId : Id; quantidade : Nat };

  type EstruturaBom = {
    id : Id;
    produtoId : Id;
    componentes : [BomComponente];
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  type AccessState = {
    var records : Map.Map<Principal, AccessRecord>;
    var initialized : Bool;
  };

  type CadastrosState = {
    var nextProdutoId : Nat;
    var nextInsumoId : Nat;
    var nextFornecedorId : Nat;
    var nextLinhaId : Nat;
    var nextCalendarioId : Nat;
    var nextBomId : Nat;
  };

  type CadastrosCollections = {
    produtos : Map.Map<Id, Produto>;
    insumos : Map.Map<Id, Insumo>;
    fornecedores : Map.Map<Id, Fornecedor>;
    linhas : Map.Map<Id, LinhaProducao>;
    calendarios : Map.Map<Id, Calendario>;
    boms : Map.Map<Id, EstruturaBom>;
    counters : CadastrosState;
  };

  type NewActor = {
    accessControlState : AccessControl.AccessControlState;
    accessState : AccessState;
    cadastros : CadastrosCollections;
  };

  public func migration(_old : OldActor) : NewActor {
    {
      accessControlState = AccessControl.initState();
      accessState = {
        var records = Map.empty();
        var initialized = false;
      };
      cadastros = {
        produtos = Map.empty();
        insumos = Map.empty();
        fornecedores = Map.empty();
        linhas = Map.empty();
        calendarios = Map.empty();
        boms = Map.empty();
        counters = {
          var nextProdutoId = 0;
          var nextInsumoId = 0;
          var nextFornecedorId = 0;
          var nextLinhaId = 0;
          var nextCalendarioId = 0;
          var nextBomId = 0;
        };
      };
    };
  };
};
