import OQL "mo:caffeineai-oql";
import Types "../types/cadastros";

module {
  public func _toRow(self : Types.ProdutoStatus) : OQL.Value =
    #text(switch (self) { case (#ativo) "ativo"; case (#inativo) "inativo" });
};
