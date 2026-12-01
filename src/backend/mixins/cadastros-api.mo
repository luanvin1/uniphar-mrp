import Result "mo:core/Result";
import Types "../types/cadastros";
import CadastrosLib "../lib/cadastros";
import AccessLib "../lib/access";

mixin (
  accessState : AccessLib.AccessState,
  cadastros : CadastrosLib.State,
) {
  // ---- Produtos ----
  public query ({ caller }) func listProdutos() : async [Types.Produto] {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.listProdutos(cadastros);
  };
  public shared ({ caller }) func createProduto(input : Types.ProdutoInput) : async Result.Result<Types.Produto, Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.createProduto(cadastros, input);
  };
  public shared ({ caller }) func updateProduto(id : Types.Id, input : Types.ProdutoInput) : async Result.Result<Types.Produto, Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.updateProduto(cadastros, id, input);
  };
  public shared ({ caller }) func deleteProduto(id : Types.Id) : async Result.Result<(), Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.deleteProduto(cadastros, id);
  };

  // ---- Insumos ----
  public query ({ caller }) func listInsumos() : async [Types.Insumo] {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.listInsumos(cadastros);
  };
  public shared ({ caller }) func createInsumo(input : Types.InsumoInput) : async Result.Result<Types.Insumo, Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.createInsumo(cadastros, input);
  };
  public shared ({ caller }) func updateInsumo(id : Types.Id, input : Types.InsumoInput) : async Result.Result<Types.Insumo, Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.updateInsumo(cadastros, id, input);
  };
  public shared ({ caller }) func deleteInsumo(id : Types.Id) : async Result.Result<(), Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.deleteInsumo(cadastros, id);
  };

  // ---- Fornecedores ----
  public query ({ caller }) func listFornecedores() : async [Types.Fornecedor] {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.listFornecedores(cadastros);
  };
  public shared ({ caller }) func createFornecedor(input : Types.FornecedorInput) : async Result.Result<Types.Fornecedor, Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.createFornecedor(cadastros, input);
  };
  public shared ({ caller }) func updateFornecedor(id : Types.Id, input : Types.FornecedorInput) : async Result.Result<Types.Fornecedor, Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.updateFornecedor(cadastros, id, input);
  };
  public shared ({ caller }) func deleteFornecedor(id : Types.Id) : async Result.Result<(), Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.deleteFornecedor(cadastros, id);
  };

  // ---- Linhas de produção ----
  public query ({ caller }) func listLinhas() : async [Types.LinhaProducao] {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.listLinhas(cadastros);
  };
  public shared ({ caller }) func createLinha(input : Types.LinhaProducaoInput) : async Result.Result<Types.LinhaProducao, Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.createLinha(cadastros, input);
  };
  public shared ({ caller }) func updateLinha(id : Types.Id, input : Types.LinhaProducaoInput) : async Result.Result<Types.LinhaProducao, Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.updateLinha(cadastros, id, input);
  };
  public shared ({ caller }) func deleteLinha(id : Types.Id) : async Result.Result<(), Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.deleteLinha(cadastros, id);
  };

  // ---- Calendários ----
  public query ({ caller }) func listCalendarios() : async [Types.Calendario] {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.listCalendarios(cadastros);
  };
  public shared ({ caller }) func createCalendario(input : Types.CalendarioInput) : async Result.Result<Types.Calendario, Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.createCalendario(cadastros, input);
  };
  public shared ({ caller }) func updateCalendario(id : Types.Id, input : Types.CalendarioInput) : async Result.Result<Types.Calendario, Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.updateCalendario(cadastros, id, input);
  };
  public shared ({ caller }) func deleteCalendario(id : Types.Id) : async Result.Result<(), Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.deleteCalendario(cadastros, id);
  };

  // ---- Estruturas BOM ----
  public query ({ caller }) func listBoms() : async [Types.EstruturaBom] {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.listBoms(cadastros);
  };
  public query ({ caller }) func getBom(produtoId : Types.Id) : async ?Types.EstruturaBom {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.getBom(cadastros, produtoId);
  };
  public shared ({ caller }) func saveBom(produtoId : Types.Id, componentes : [Types.BomComponente]) : async Result.Result<Types.EstruturaBom, Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.saveBom(cadastros, produtoId, componentes);
  };
  public shared ({ caller }) func deleteBom(produtoId : Types.Id) : async Result.Result<(), Text> {
    AccessLib.requireApproved(accessState, caller);
    CadastrosLib.deleteBom(cadastros, produtoId);
  };
};
