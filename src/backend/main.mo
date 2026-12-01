import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Expose "mo:caffeineai-oql/Expose";
import MapEntity "mo:caffeineai-oql/MapEntity";
import Entity "mo:caffeineai-oql/Entity";
import RecordValue "mo:caffeineai-oql/RecordValue";
import NatValue "mo:caffeineai-oql/NatValue";
import IntValue "mo:caffeineai-oql/IntValue";
import TextValue "mo:caffeineai-oql/TextValue";
import ProdutoStatusValue "lib/ProdutoStatusValue";
import AccessLib "lib/access";
import CadastrosLib "lib/cadastros";
import AccessApiMixin "mixins/access-api";
import CadastrosApiMixin "mixins/cadastros-api";
import ApiDocMixin "mixins/api-doc";

actor {
  let accessControlState : AccessControl.AccessControlState;
  include MixinAuthorization(accessControlState, null);

  // Access records (approval + department + role).
  let accessState : AccessLib.AccessState;

  // Cadastros collections + id counters.
  let cadastros : CadastrosLib.State;

  include AccessApiMixin(accessState);
  include CadastrosApiMixin(accessState, cadastros);
  include ApiDocMixin();

  include Expose({
    entities = [
      cadastros.produtos.toEntity("produto", "Produto", "id")
        .sample({
          id = 0;
          codigo = "";
          descricao = "";
          unidade = "";
          status = #ativo;
          createdAt = 0;
          updatedAt = 0;
        })
        .controllerOnly()
        .build(),
      cadastros.insumos.toEntity("insumo", "Insumo", "id")
        .sample({
          id = 0;
          codigo = "";
          descricao = "";
          unidade = "";
          estoqueMinimo = 0;
          createdAt = 0;
          updatedAt = 0;
        })
        .controllerOnly()
        .build(),
      cadastros.fornecedores.toEntity("fornecedor", "Fornecedor", "id")
        .sample({
          id = 0;
          razaoSocial = "";
          cnpj = "";
          contato = "";
          createdAt = 0;
          updatedAt = 0;
        })
        .controllerOnly()
        .build(),
      cadastros.linhas.toEntity("linhaProducao", "LinhaProducao", "id")
        .sample({
          id = 0;
          codigo = "";
          descricao = "";
          createdAt = 0;
          updatedAt = 0;
        })
        .controllerOnly()
        .build(),
      cadastros.calendarios.toEntity("calendario", "Calendario", "id")
        .sample({
          id = 0;
          nome = "";
          diasUteis = 0;
          horasPorDia = 0;
          createdAt = 0;
          updatedAt = 0;
        })
        .controllerOnly()
        .build(),
      cadastros.boms.toEntityManual("estruturaBom", "EstruturaBom", "id")
        .sample({
          id = 0;
          produtoId = 0;
          componentes = [];
          createdAt = 0;
          updatedAt = 0;
        })
        .payload("id", func b = b.id)
        .payload("produtoId", func b = b.produtoId)
        .payload("componentes", func b = b.componentes.size())
        .payload("createdAt", func b = b.createdAt)
        .payload("updatedAt", func b = b.updatedAt)
        .controllerOnly()
        .build(),
    ];
  });
};
