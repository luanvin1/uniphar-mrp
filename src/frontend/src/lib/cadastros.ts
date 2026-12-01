import type {
  BomComponente,
  CalendarioInput,
  FornecedorInput,
  Id,
  InsumoInput,
  LinhaProducaoInput,
  ProdutoInput,
} from "@/backend";
import { useBackend } from "@/lib/actor";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

/** Unwraps a backend `Result` variant, throwing the error text on failure. */
export function unwrapResult<T>(
  result: { __kind__: "ok"; ok: T } | { __kind__: "err"; err: string },
): T {
  if (result.__kind__ === "err") throw new Error(result.err);
  return result.ok;
}

export const cadastroKeys = {
  produtos: ["cadastros", "produtos"] as const,
  insumos: ["cadastros", "insumos"] as const,
  fornecedores: ["cadastros", "fornecedores"] as const,
  linhas: ["cadastros", "linhas"] as const,
  calendarios: ["cadastros", "calendarios"] as const,
  boms: ["cadastros", "boms"] as const,
  bom: (produtoId: Id) => ["cadastros", "bom", produtoId.toString()] as const,
};

// ---- Produtos ----
export function useProdutos() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: cadastroKeys.produtos,
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProdutos();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateProduto() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: ProdutoInput) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.createProduto(input));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: cadastroKeys.produtos });
    },
  });
}

export function useUpdateProduto() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: Id; input: ProdutoInput }) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.updateProduto(id, input));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: cadastroKeys.produtos });
    },
  });
}

export function useDeleteProduto() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: Id) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.deleteProduto(id));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: cadastroKeys.produtos });
    },
  });
}

// ---- Insumos ----
export function useInsumos() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: cadastroKeys.insumos,
    queryFn: async () => {
      if (!actor) return [];
      return actor.listInsumos();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateInsumo() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: InsumoInput) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.createInsumo(input));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: cadastroKeys.insumos });
    },
  });
}

export function useUpdateInsumo() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: Id; input: InsumoInput }) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.updateInsumo(id, input));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: cadastroKeys.insumos });
    },
  });
}

export function useDeleteInsumo() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: Id) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.deleteInsumo(id));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: cadastroKeys.insumos });
    },
  });
}

// ---- Fornecedores ----
export function useFornecedores() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: cadastroKeys.fornecedores,
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFornecedores();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateFornecedor() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: FornecedorInput) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.createFornecedor(input));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: cadastroKeys.fornecedores,
      });
    },
  });
}

export function useUpdateFornecedor() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: Id; input: FornecedorInput }) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.updateFornecedor(id, input));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: cadastroKeys.fornecedores,
      });
    },
  });
}

export function useDeleteFornecedor() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: Id) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.deleteFornecedor(id));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: cadastroKeys.fornecedores,
      });
    },
  });
}

// ---- Linhas de produção ----
export function useLinhas() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: cadastroKeys.linhas,
    queryFn: async () => {
      if (!actor) return [];
      return actor.listLinhas();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateLinha() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: LinhaProducaoInput) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.createLinha(input));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: cadastroKeys.linhas });
    },
  });
}

export function useUpdateLinha() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: Id;
      input: LinhaProducaoInput;
    }) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.updateLinha(id, input));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: cadastroKeys.linhas });
    },
  });
}

export function useDeleteLinha() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: Id) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.deleteLinha(id));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: cadastroKeys.linhas });
    },
  });
}

// ---- Calendários ----
export function useCalendarios() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: cadastroKeys.calendarios,
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCalendarios();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateCalendario() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CalendarioInput) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.createCalendario(input));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: cadastroKeys.calendarios,
      });
    },
  });
}

export function useUpdateCalendario() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: Id; input: CalendarioInput }) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.updateCalendario(id, input));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: cadastroKeys.calendarios,
      });
    },
  });
}

export function useDeleteCalendario() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: Id) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.deleteCalendario(id));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: cadastroKeys.calendarios,
      });
    },
  });
}

// ---- Estruturas BOM ----
export function useBoms() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: cadastroKeys.boms,
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBoms();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBom(produtoId: Id | null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: cadastroKeys.bom(produtoId ?? 0n),
    queryFn: async () => {
      if (!actor || produtoId === null) return null;
      return actor.getBom(produtoId);
    },
    enabled: !!actor && !isFetching && produtoId !== null,
  });
}

export function useSaveBom() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      produtoId,
      componentes,
    }: {
      produtoId: Id;
      componentes: BomComponente[];
    }) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.saveBom(produtoId, componentes));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: cadastroKeys.boms });
      void queryClient.invalidateQueries({ queryKey: ["cadastros", "bom"] });
    },
  });
}

export function useDeleteBom() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (produtoId: Id) => {
      if (!actor) throw new Error("Backend indisponível");
      return unwrapResult(await actor.deleteBom(produtoId));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: cadastroKeys.boms });
      void queryClient.invalidateQueries({ queryKey: ["cadastros", "bom"] });
    },
  });
}
