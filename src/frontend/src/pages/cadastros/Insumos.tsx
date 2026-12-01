import type { Insumo, InsumoInput } from "@/backend";
import { ConfirmDeleteDialog } from "@/components/layout/ConfirmDeleteDialog";
import { DataTable, type DataTableColumn } from "@/components/layout/DataTable";
import { EmptyState } from "@/components/layout/EmptyState";
import { PageHeader } from "@/components/layout/PageHeader";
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
  useCreateInsumo,
  useDeleteInsumo,
  useInsumos,
  useUpdateInsumo,
} from "@/lib/cadastros";
import { Boxes, Loader2, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

const UNIDADES = ["UN", "KG", "L", "M", "M2", "PC"] as const;

interface FormState {
  codigo: string;
  descricao: string;
  unidade: string;
  estoqueMinimo: string;
}

const EMPTY_FORM: FormState = {
  codigo: "",
  descricao: "",
  unidade: "UN",
  estoqueMinimo: "0",
};

export default function InsumosPage() {
  const { data: insumos = [], isLoading } = useInsumos();
  const createInsumo = useCreateInsumo();
  const updateInsumo = useUpdateInsumo();
  const deleteInsumo = useDeleteInsumo();

  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Insumo | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Insumo | null>(null);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return insumos;
    return insumos.filter(
      (item) =>
        item.codigo.toLowerCase().includes(term) ||
        item.descricao.toLowerCase().includes(term),
    );
  }, [insumos, search]);

  function openCreate() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setDialogOpen(true);
  }

  function openEdit(insumo: Insumo) {
    setEditing(insumo);
    setForm({
      codigo: insumo.codigo,
      descricao: insumo.descricao,
      unidade: insumo.unidade || "UN",
      estoqueMinimo: insumo.estoqueMinimo.toString(),
    });
    setFormError(null);
    setDialogOpen(true);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const codigo = form.codigo.trim();
    const descricao = form.descricao.trim();
    if (!codigo) {
      setFormError("Informe o código do insumo.");
      return;
    }
    if (!descricao) {
      setFormError("Informe a descrição do insumo.");
      return;
    }

    const parsedMin = Number.parseInt(form.estoqueMinimo, 10);
    const estoqueMinimo =
      Number.isNaN(parsedMin) || parsedMin < 0 ? 0 : parsedMin;

    const input: InsumoInput = {
      codigo,
      descricao,
      unidade: form.unidade,
      estoqueMinimo: BigInt(estoqueMinimo),
    };

    const onError = (error: unknown) => {
      setFormError(
        error instanceof Error && error.message
          ? error.message
          : "Não foi possível salvar o insumo.",
      );
    };

    if (editing) {
      updateInsumo.mutate(
        { id: editing.id, input },
        {
          onSuccess: () => {
            toast.success("Insumo atualizado");
            setDialogOpen(false);
          },
          onError,
        },
      );
    } else {
      createInsumo.mutate(input, {
        onSuccess: () => {
          toast.success("Insumo criado");
          setDialogOpen(false);
        },
        onError,
      });
    }
  }

  function handleDelete() {
    if (!deleteTarget) return;
    deleteInsumo.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast.success("Insumo excluído");
        setDeleteTarget(null);
      },
      onError: (error) => {
        toast.error(
          error instanceof Error && error.message
            ? error.message
            : "Não foi possível excluir o insumo.",
        );
      },
    });
  }

  const isSaving = createInsumo.isPending || updateInsumo.isPending;

  const columns: DataTableColumn<Insumo>[] = [
    {
      key: "codigo",
      header: "Código",
      cell: (row) => (
        <span className="font-mono text-[13px] font-medium text-foreground">
          {row.codigo}
        </span>
      ),
    },
    {
      key: "descricao",
      header: "Descrição",
      cell: (row) => <span className="text-foreground">{row.descricao}</span>,
    },
    {
      key: "unidade",
      header: "Unidade",
      cell: (row) => (
        <span className="text-muted-foreground">{row.unidade}</span>
      ),
    },
    {
      key: "estoqueMinimo",
      header: "Estoque mínimo",
      align: "right",
      cell: (row) => (
        <span className="font-mono tabular-nums text-foreground">
          {row.estoqueMinimo.toString()}
        </span>
      ),
    },
    {
      key: "acoes",
      header: <span className="sr-only">Ações</span>,
      align: "right",
      className: "w-[104px]",
      cell: (row) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Editar"
            data-ocid="insumos.edit_button"
            onClick={() => openEdit(row)}
            className="size-8 text-muted-foreground hover:text-foreground"
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Excluir"
            data-ocid="insumos.delete_button"
            onClick={() => setDeleteTarget(row)}
            className="size-8 text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div data-ocid="insumos.page" className="space-y-6">
      <PageHeader
        eyebrow="Cadastros"
        title="Insumos"
        description="Matérias-primas e componentes usados nas estruturas BOM."
        action={
          <Button
            type="button"
            data-ocid="insumos.primary_button"
            onClick={openCreate}
          >
            <Plus className="size-4" />
            Novo insumo
          </Button>
        }
      />

      <div className="rounded-lg border border-border bg-card shadow-subtle">
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              data-ocid="insumos.search_input"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar por código ou descrição"
              aria-label="Buscar por código ou descrição"
              className="pl-9"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "insumo" : "insumos"}
          </p>
        </div>

        <DataTable
          ocid="insumos.table"
          columns={columns}
          rows={filtered}
          getRowId={(row) => row.id.toString()}
          isLoading={isLoading}
          emptyState={
            search.trim() ? (
              <EmptyState
                icon={<Search />}
                title="Nenhum insumo encontrado"
                description="Ajuste a busca para localizar outro insumo."
              />
            ) : (
              <EmptyState
                icon={<Boxes />}
                title="Nenhum insumo cadastrado"
                description="Cadastre o primeiro insumo para começar."
                action={
                  <Button
                    type="button"
                    data-ocid="insumos.empty_state.button"
                    onClick={openCreate}
                  >
                    <Plus className="size-4" />
                    Novo insumo
                  </Button>
                }
              />
            )
          }
        />
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent data-ocid="insumos.dialog" className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">
              {editing ? "Editar insumo" : "Novo insumo"}
            </DialogTitle>
            <DialogDescription>
              {editing
                ? "Atualize os dados do insumo selecionado."
                : "Preencha os dados para cadastrar um novo insumo."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="insumo-codigo">
                Código <span className="text-destructive">*</span>
              </Label>
              <Input
                id="insumo-codigo"
                data-ocid="insumos.codigo.input"
                value={form.codigo}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, codigo: event.target.value }))
                }
                placeholder="Ex.: INS-001"
                autoComplete="off"
                className="font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="insumo-descricao">
                Descrição <span className="text-destructive">*</span>
              </Label>
              <Input
                id="insumo-descricao"
                data-ocid="insumos.descricao.input"
                value={form.descricao}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    descricao: event.target.value,
                  }))
                }
                placeholder="Ex.: Paracetamol 500mg"
                autoComplete="off"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="insumo-unidade">Unidade</Label>
                <Select
                  value={form.unidade}
                  onValueChange={(value) =>
                    setForm((prev) => ({ ...prev, unidade: value }))
                  }
                >
                  <SelectTrigger
                    id="insumo-unidade"
                    data-ocid="insumos.unidade.select"
                  >
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    {UNIDADES.map((unidade) => (
                      <SelectItem key={unidade} value={unidade}>
                        {unidade}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="insumo-estoque">Estoque mínimo</Label>
                <Input
                  id="insumo-estoque"
                  data-ocid="insumos.estoque.input"
                  type="number"
                  min={0}
                  step={1}
                  value={form.estoqueMinimo}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      estoqueMinimo: event.target.value,
                    }))
                  }
                  className="font-mono tabular-nums"
                />
              </div>
            </div>

            {formError && (
              <p
                data-ocid="insumos.error_state"
                className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive"
              >
                {formError}
              </p>
            )}

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                data-ocid="insumos.cancel_button"
                onClick={() => setDialogOpen(false)}
                disabled={isSaving}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                data-ocid="insumos.submit_button"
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
        title="Excluir insumo"
        description={
          deleteTarget
            ? `Tem certeza que deseja excluir o insumo "${deleteTarget.descricao}"? Esta ação não pode ser desfeita.`
            : "Esta ação não pode ser desfeita."
        }
        confirmLabel="Excluir"
        isPending={deleteInsumo.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}
