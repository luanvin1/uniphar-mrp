import type { Fornecedor, FornecedorInput, Id } from "@/backend";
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
  useCreateFornecedor,
  useDeleteFornecedor,
  useFornecedores,
  useUpdateFornecedor,
} from "@/lib/cadastros";
import { Loader2, Pencil, Plus, Search, Trash2, Truck } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

/** Formats a CNPJ as 00.000.000/0000-00 when it has 14 digits. */
function formatCnpj(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 14);
  if (digits.length !== 14) return value;
  return digits.replace(
    /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
    "$1.$2.$3/$4-$5",
  );
}

/** Applies the CNPJ input mask progressively as the user types. */
function maskCnpj(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 14);
  return digits
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

function isValidContato(value: string): boolean {
  const trimmed = value.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const isPhone = /^[+\d][\d\s().-]{6,}$/.test(trimmed);
  return isEmail || isPhone;
}

interface FormState {
  razaoSocial: string;
  cnpj: string;
  contato: string;
}

const emptyForm: FormState = { razaoSocial: "", cnpj: "", contato: "" };

export default function FornecedoresPage() {
  const { data: fornecedores = [], isLoading } = useFornecedores();
  const createFornecedor = useCreateFornecedor();
  const updateFornecedor = useUpdateFornecedor();
  const deleteFornecedor = useDeleteFornecedor();

  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Fornecedor | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [formError, setFormError] = useState<string | null>(null);
  const [toDelete, setToDelete] = useState<Fornecedor | null>(null);

  const isSaving = createFornecedor.isPending || updateFornecedor.isPending;

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return fornecedores;
    return fornecedores.filter((f) => {
      const cnpjDigits = f.cnpj.replace(/\D/g, "");
      return (
        f.razaoSocial.toLowerCase().includes(term) ||
        f.cnpj.toLowerCase().includes(term) ||
        cnpjDigits.includes(term.replace(/\D/g, ""))
      );
    });
  }, [fornecedores, search]);

  function openCreate() {
    setEditing(null);
    setForm(emptyForm);
    setErrors({});
    setFormError(null);
    setDialogOpen(true);
  }

  function openEdit(fornecedor: Fornecedor) {
    setEditing(fornecedor);
    setForm({
      razaoSocial: fornecedor.razaoSocial,
      cnpj: maskCnpj(fornecedor.cnpj),
      contato: fornecedor.contato,
    });
    setErrors({});
    setFormError(null);
    setDialogOpen(true);
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.razaoSocial.trim()) {
      next.razaoSocial = "Informe a razão social.";
    }
    const cnpjDigits = form.cnpj.replace(/\D/g, "");
    if (!cnpjDigits) {
      next.cnpj = "Informe o CNPJ.";
    } else if (cnpjDigits.length !== 14) {
      next.cnpj = "O CNPJ deve ter 14 dígitos.";
    }
    if (!form.contato.trim()) {
      next.contato = "Informe um contato.";
    } else if (!isValidContato(form.contato)) {
      next.contato = "Informe um e-mail ou telefone válido.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    if (!validate()) return;

    const input: FornecedorInput = {
      razaoSocial: form.razaoSocial.trim(),
      cnpj: form.cnpj.replace(/\D/g, ""),
      contato: form.contato.trim(),
    };

    const onError = (error: unknown) => {
      setFormError(
        error instanceof Error && error.message
          ? error.message
          : "Não foi possível salvar o fornecedor.",
      );
    };

    if (editing) {
      updateFornecedor.mutate(
        { id: editing.id, input },
        {
          onSuccess: () => {
            toast.success("Fornecedor atualizado");
            setDialogOpen(false);
          },
          onError,
        },
      );
    } else {
      createFornecedor.mutate(input, {
        onSuccess: () => {
          toast.success("Fornecedor criado");
          setDialogOpen(false);
        },
        onError,
      });
    }
  }

  function handleDelete() {
    if (!toDelete) return;
    const id: Id = toDelete.id;
    deleteFornecedor.mutate(id, {
      onSuccess: () => {
        toast.success("Fornecedor excluído");
        setToDelete(null);
      },
      onError: (error) => {
        toast.error(
          error instanceof Error && error.message
            ? error.message
            : "Não foi possível excluir o fornecedor.",
        );
      },
    });
  }

  const columns: DataTableColumn<Fornecedor>[] = [
    {
      key: "razaoSocial",
      header: "Razão social",
      cell: (row) => (
        <span className="font-medium text-foreground">{row.razaoSocial}</span>
      ),
    },
    {
      key: "cnpj",
      header: "CNPJ",
      cell: (row) => (
        <span className="font-mono text-[13px] tracking-tight text-muted-foreground">
          {formatCnpj(row.cnpj)}
        </span>
      ),
    },
    {
      key: "contato",
      header: "Contato",
      cell: (row) => (
        <span className="text-muted-foreground">{row.contato}</span>
      ),
    },
    {
      key: "acoes",
      header: "Ações",
      align: "right",
      className: "w-[120px]",
      cell: (row) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Editar"
            data-ocid="fornecedores.edit_button"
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
            data-ocid="fornecedores.delete_button"
            onClick={() => setToDelete(row)}
            className="size-8 text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div data-ocid="fornecedores.page" className="space-y-6">
      <PageHeader
        eyebrow="Cadastros"
        title="Fornecedores"
        description="Parceiros de fornecimento de insumos."
        action={
          <Button
            type="button"
            data-ocid="fornecedores.primary_button"
            onClick={openCreate}
          >
            <Plus className="size-4" />
            Novo fornecedor
          </Button>
        }
      />

      <section className="overflow-hidden rounded-lg border border-border bg-card shadow-subtle">
        <div className="flex flex-col gap-3 border-b border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar por razão social ou CNPJ"
              aria-label="Buscar por razão social ou CNPJ"
              data-ocid="fornecedores.search_input"
              className="pl-9"
            />
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {filtered.length}{" "}
            {filtered.length === 1 ? "fornecedor" : "fornecedores"}
          </p>
        </div>

        <DataTable
          columns={columns}
          rows={filtered}
          getRowId={(row) => row.id.toString()}
          isLoading={isLoading}
          ocid="fornecedores.table"
          emptyState={
            search.trim() ? (
              <EmptyState
                icon={<Search />}
                title="Nenhum fornecedor encontrado"
                description="Ajuste a busca por razão social ou CNPJ."
              />
            ) : (
              <EmptyState
                icon={<Truck />}
                title="Nenhum fornecedor cadastrado"
                description="Cadastre o primeiro fornecedor para começar."
                action={
                  <Button
                    type="button"
                    data-ocid="fornecedores.empty_state.button"
                    onClick={openCreate}
                  >
                    <Plus className="size-4" />
                    Novo fornecedor
                  </Button>
                }
              />
            )
          }
        />
      </section>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent data-ocid="fornecedores.dialog">
          <DialogHeader>
            <DialogTitle className="font-display">
              {editing ? "Editar fornecedor" : "Novo fornecedor"}
            </DialogTitle>
            <DialogDescription>
              {editing
                ? "Atualize os dados do parceiro de fornecimento."
                : "Registre um novo parceiro de fornecimento de insumos."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <Label htmlFor="fornecedor-razao">
                Razão social <span className="text-destructive">*</span>
              </Label>
              <Input
                id="fornecedor-razao"
                value={form.razaoSocial}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    razaoSocial: event.target.value,
                  }))
                }
                aria-invalid={!!errors.razaoSocial}
                aria-describedby={
                  errors.razaoSocial ? "fornecedor-razao-error" : undefined
                }
                data-ocid="fornecedores.razao_input"
                autoComplete="organization"
              />
              {errors.razaoSocial && (
                <p
                  id="fornecedor-razao-error"
                  data-ocid="fornecedores.razao_error"
                  className="text-xs text-destructive"
                >
                  {errors.razaoSocial}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="fornecedor-cnpj">
                CNPJ <span className="text-destructive">*</span>
              </Label>
              <Input
                id="fornecedor-cnpj"
                value={form.cnpj}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    cnpj: maskCnpj(event.target.value),
                  }))
                }
                placeholder="00.000.000/0000-00"
                inputMode="numeric"
                aria-invalid={!!errors.cnpj}
                aria-describedby={
                  errors.cnpj ? "fornecedor-cnpj-error" : undefined
                }
                data-ocid="fornecedores.cnpj_input"
                className="font-mono"
              />
              {errors.cnpj && (
                <p
                  id="fornecedor-cnpj-error"
                  data-ocid="fornecedores.cnpj_error"
                  className="text-xs text-destructive"
                >
                  {errors.cnpj}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="fornecedor-contato">
                Contato <span className="text-destructive">*</span>
              </Label>
              <Input
                id="fornecedor-contato"
                value={form.contato}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, contato: event.target.value }))
                }
                placeholder="E-mail ou telefone"
                aria-invalid={!!errors.contato}
                aria-describedby={
                  errors.contato ? "fornecedor-contato-error" : undefined
                }
                data-ocid="fornecedores.contato_input"
              />
              {errors.contato && (
                <p
                  id="fornecedor-contato-error"
                  data-ocid="fornecedores.contato_error"
                  className="text-xs text-destructive"
                >
                  {errors.contato}
                </p>
              )}
            </div>

            {formError && (
              <p
                data-ocid="fornecedores.form_error"
                className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive"
              >
                {formError}
              </p>
            )}

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                data-ocid="fornecedores.cancel_button"
                onClick={() => setDialogOpen(false)}
                disabled={isSaving}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                data-ocid="fornecedores.submit_button"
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
        open={!!toDelete}
        onOpenChange={(open) => {
          if (!open) setToDelete(null);
        }}
        title="Excluir fornecedor"
        description={
          toDelete
            ? `Tem certeza que deseja excluir "${toDelete.razaoSocial}"? Esta ação não pode ser desfeita.`
            : undefined
        }
        confirmLabel="Excluir"
        isPending={deleteFornecedor.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}
