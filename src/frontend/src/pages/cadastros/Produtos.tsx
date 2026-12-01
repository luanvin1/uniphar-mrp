import {
  type Id,
  type Produto,
  type ProdutoInput,
  ProdutoStatus,
} from "@/backend";
import { ConfirmDeleteDialog } from "@/components/layout/ConfirmDeleteDialog";
import { DataTable, type DataTableColumn } from "@/components/layout/DataTable";
import { EmptyState } from "@/components/layout/EmptyState";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatusBadge } from "@/components/layout/StatusBadge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useCreateProduto,
  useDeleteProduto,
  useProdutos,
  useUpdateProduto,
} from "@/lib/cadastros";
import {
  AlertCircle,
  Loader2,
  Package,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

const UNIDADES = ["UN", "KG", "L", "CX", "PC", "M"] as const;

type StatusFilter = "todos" | ProdutoStatus;

interface FormState {
  codigo: string;
  descricao: string;
  unidade: string;
  status: ProdutoStatus;
}

const EMPTY_FORM: FormState = {
  codigo: "",
  descricao: "",
  unidade: "UN",
  status: ProdutoStatus.ativo,
};

export default function ProdutosPage() {
  const { data: produtos = [], isLoading } = useProdutos();
  const createProduto = useCreateProduto();
  const updateProduto = useUpdateProduto();
  const deleteProduto = useDeleteProduto();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("todos");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Produto | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<Produto | null>(null);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return produtos.filter((p) => {
      const matchesTerm =
        term === "" ||
        p.codigo.toLowerCase().includes(term) ||
        p.descricao.toLowerCase().includes(term);
      const matchesStatus =
        statusFilter === "todos" || p.status === statusFilter;
      return matchesTerm && matchesStatus;
    });
  }, [produtos, search, statusFilter]);

  const isSaving = createProduto.isPending || updateProduto.isPending;

  function openCreate() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setDialogOpen(true);
  }

  function openEdit(produto: Produto) {
    setEditing(produto);
    setForm({
      codigo: produto.codigo,
      descricao: produto.descricao,
      unidade: produto.unidade,
      status: produto.status,
    });
    setFormError(null);
    setDialogOpen(true);
  }

  function handleDialogChange(open: boolean) {
    if (!open && isSaving) return;
    setDialogOpen(open);
    if (!open) setFormError(null);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const codigo = form.codigo.trim();
    const descricao = form.descricao.trim();
    if (!codigo || !descricao) {
      setFormError("Preencha o código e a descrição do produto.");
      return;
    }
    const input: ProdutoInput = {
      codigo,
      descricao,
      unidade: form.unidade,
      status: form.status,
    };
    setFormError(null);

    if (editing) {
      updateProduto.mutate(
        { id: editing.id, input },
        {
          onSuccess: () => {
            toast.success("Produto atualizado");
            setDialogOpen(false);
          },
          onError: (error) => setFormError(error.message),
        },
      );
    } else {
      createProduto.mutate(input, {
        onSuccess: () => {
          toast.success("Produto criado");
          setDialogOpen(false);
        },
        onError: (error) => setFormError(error.message),
      });
    }
  }

  function handleConfirmDelete() {
    if (!deleteTarget) return;
    deleteProduto.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast.success("Produto excluído");
        setDeleteTarget(null);
      },
      onError: (error) => {
        toast.error(error.message);
        setDeleteTarget(null);
      },
    });
  }

  const columns: DataTableColumn<Produto>[] = [
    {
      key: "codigo",
      header: "Código",
      cell: (p) => (
        <span className="font-mono text-[13px] font-medium text-foreground">
          {p.codigo}
        </span>
      ),
    },
    {
      key: "descricao",
      header: "Descrição",
      cell: (p) => <span className="font-medium">{p.descricao}</span>,
    },
    {
      key: "unidade",
      header: "Unidade",
      cell: (p) => (
        <span className="font-mono text-[13px] text-muted-foreground">
          {p.unidade}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (p) =>
        p.status === ProdutoStatus.ativo ? (
          <StatusBadge tone="success">Ativo</StatusBadge>
        ) : (
          <StatusBadge tone="neutral">Inativo</StatusBadge>
        ),
    },
    {
      key: "acoes",
      header: "Ações",
      align: "right",
      cell: (p) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Editar"
            data-ocid="produtos.edit_button"
            onClick={() => openEdit(p)}
            className="size-8 text-muted-foreground hover:text-foreground"
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Excluir"
            data-ocid="produtos.delete_button"
            onClick={() => setDeleteTarget(p)}
            className="size-8 text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      ),
    },
  ];

  const hasAny = produtos.length > 0;

  return (
    <div data-ocid="produtos.page" className="space-y-6">
      <PageHeader
        eyebrow="Cadastros"
        title="Produtos"
        description="Cadastro de produtos acabados e itens de venda."
        action={
          <Button
            type="button"
            data-ocid="produtos.primary_button"
            onClick={openCreate}
          >
            <Plus className="size-4" />
            Novo produto
          </Button>
        }
      />

      <div className="rounded-lg border border-border bg-card shadow-subtle">
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center">
          <Input
            data-ocid="produtos.search_input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por código ou descrição"
            className="sm:max-w-sm"
            aria-label="Buscar por código ou descrição"
          />
          <Select
            value={statusFilter}
            onValueChange={(value) => setStatusFilter(value as StatusFilter)}
          >
            <SelectTrigger
              data-ocid="produtos.status_select"
              className="w-full sm:w-44"
              aria-label="Filtrar por status"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              <SelectItem value={ProdutoStatus.ativo}>Ativo</SelectItem>
              <SelectItem value={ProdutoStatus.inativo}>Inativo</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <DataTable
          ocid="produtos.table"
          columns={columns}
          rows={filtered}
          getRowId={(p) => p.id.toString()}
          isLoading={isLoading}
          emptyState={
            hasAny ? (
              <EmptyState
                icon={<Package />}
                title="Nenhum produto encontrado"
                description="Ajuste a busca ou o filtro de status para ver outros produtos."
              />
            ) : (
              <EmptyState
                icon={<Package />}
                title="Nenhum produto cadastrado"
                description="Cadastre o primeiro produto para começar."
                action={
                  <Button
                    type="button"
                    data-ocid="produtos.empty_state.button"
                    onClick={openCreate}
                  >
                    <Plus className="size-4" />
                    Novo produto
                  </Button>
                }
              />
            )
          }
        />
      </div>

      <Dialog open={dialogOpen} onOpenChange={handleDialogChange}>
        <DialogContent data-ocid="produtos.dialog" className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display">
              {editing ? "Editar produto" : "Novo produto"}
            </DialogTitle>
            <DialogDescription>
              Informe os dados do produto acabado ou item de venda.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            {formError && (
              <Alert variant="destructive" data-ocid="produtos.error_state">
                <AlertCircle className="size-4" />
                <AlertDescription>{formError}</AlertDescription>
              </Alert>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="produto-codigo">
                  Código <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="produto-codigo"
                  data-ocid="produtos.codigo_input"
                  value={form.codigo}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, codigo: e.target.value }))
                  }
                  placeholder="Ex.: PA-001"
                  className="font-mono"
                  autoComplete="off"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="produto-unidade">Unidade</Label>
                <Select
                  value={form.unidade}
                  onValueChange={(value) =>
                    setForm((f) => ({ ...f, unidade: value }))
                  }
                >
                  <SelectTrigger
                    id="produto-unidade"
                    data-ocid="produtos.unidade_select"
                    className="w-full"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {UNIDADES.map((u) => (
                      <SelectItem key={u} value={u}>
                        {u}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="produto-descricao">
                Descrição <span className="text-destructive">*</span>
              </Label>
              <Input
                id="produto-descricao"
                data-ocid="produtos.descricao_input"
                value={form.descricao}
                onChange={(e) =>
                  setForm((f) => ({ ...f, descricao: e.target.value }))
                }
                placeholder="Ex.: Dipirona 500mg comprimido"
                autoComplete="off"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="produto-status">Status</Label>
              <Select
                value={form.status}
                onValueChange={(value) =>
                  setForm((f) => ({ ...f, status: value as ProdutoStatus }))
                }
              >
                <SelectTrigger
                  id="produto-status"
                  data-ocid="produtos.form_status_select"
                  className="w-full"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ProdutoStatus.ativo}>Ativo</SelectItem>
                  <SelectItem value={ProdutoStatus.inativo}>Inativo</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                data-ocid="produtos.cancel_button"
                disabled={isSaving}
                onClick={() => handleDialogChange(false)}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                data-ocid="produtos.submit_button"
                disabled={isSaving}
              >
                {isSaving && <Loader2 className="size-4 animate-spin" />}
                Salvar
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDeleteDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Excluir produto"
        description={
          deleteTarget
            ? `Tem certeza que deseja excluir o produto "${deleteTarget.codigo} — ${deleteTarget.descricao}"? Esta ação não pode ser desfeita.`
            : undefined
        }
        confirmLabel="Excluir"
        isPending={deleteProduto.isPending}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
