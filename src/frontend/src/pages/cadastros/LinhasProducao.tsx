import type { LinhaProducao, LinhaProducaoInput } from "@/backend";
import { ConfirmDeleteDialog } from "@/components/layout/ConfirmDeleteDialog";
import { DataTable, type DataTableColumn } from "@/components/layout/DataTable";
import { EmptyState } from "@/components/layout/EmptyState";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
  useCreateLinha,
  useDeleteLinha,
  useLinhas,
  useUpdateLinha,
} from "@/lib/cadastros";
import { Factory, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type FormErrors = { codigo?: string; descricao?: string };

export default function LinhasProducaoPage() {
  const { data: linhas = [], isLoading } = useLinhas();
  const createLinha = useCreateLinha();
  const updateLinha = useUpdateLinha();
  const deleteLinha = useDeleteLinha();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<LinhaProducao | null>(null);
  const [codigo, setCodigo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [deleteTarget, setDeleteTarget] = useState<LinhaProducao | null>(null);

  const isSaving = createLinha.isPending || updateLinha.isPending;

  function openCreate() {
    setEditing(null);
    setCodigo("");
    setDescricao("");
    setErrors({});
    setDialogOpen(true);
  }

  function openEdit(linha: LinhaProducao) {
    setEditing(linha);
    setCodigo(linha.codigo);
    setDescricao(linha.descricao);
    setErrors({});
    setDialogOpen(true);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    if (!codigo.trim()) nextErrors.codigo = "Informe o código da linha.";
    if (!descricao.trim())
      nextErrors.descricao = "Informe a descrição da linha.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const input: LinhaProducaoInput = {
      codigo: codigo.trim(),
      descricao: descricao.trim(),
    };

    if (editing) {
      updateLinha.mutate(
        { id: editing.id, input },
        {
          onSuccess: () => {
            toast.success("Linha atualizada");
            setDialogOpen(false);
          },
          onError: (error) => toast.error(error.message),
        },
      );
    } else {
      createLinha.mutate(input, {
        onSuccess: () => {
          toast.success("Linha criada");
          setDialogOpen(false);
        },
        onError: (error) => toast.error(error.message),
      });
    }
  }

  function handleDelete() {
    if (!deleteTarget) return;
    deleteLinha.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast.success("Linha excluída");
        setDeleteTarget(null);
      },
      onError: (error) => toast.error(error.message),
    });
  }

  const columns: DataTableColumn<LinhaProducao>[] = [
    {
      key: "codigo",
      header: "Código",
      className: "w-[160px]",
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
            data-ocid="linhas.edit_button"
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
            data-ocid="linhas.delete_button"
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
    <div data-ocid="linhas.page" className="space-y-6">
      <PageHeader
        eyebrow="Cadastros"
        title="Linhas de produção"
        description="Recursos produtivos disponíveis para as ordens."
        action={
          <Button
            type="button"
            data-ocid="linhas.primary_button"
            onClick={openCreate}
          >
            <Plus className="size-4" />
            Nova linha
          </Button>
        }
      />

      <Card className="overflow-hidden rounded-lg border-border shadow-none">
        <DataTable
          ocid="linhas.table"
          columns={columns}
          rows={linhas}
          getRowId={(row) => row.id.toString()}
          isLoading={isLoading}
          emptyState={
            <EmptyState
              icon={<Factory />}
              title="Nenhuma linha cadastrada"
              description="Cadastre a primeira linha de produção."
              action={
                <Button
                  type="button"
                  data-ocid="linhas.empty_state.button"
                  onClick={openCreate}
                >
                  <Plus className="size-4" />
                  Nova linha
                </Button>
              }
            />
          }
        />
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent data-ocid="linhas.dialog" className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">
              {editing ? "Editar linha" : "Nova linha"}
            </DialogTitle>
            <DialogDescription>
              Informe o código e a descrição da linha de produção.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="linha-codigo">
                Código <span className="text-destructive">*</span>
              </Label>
              <Input
                id="linha-codigo"
                data-ocid="linhas.codigo.input"
                value={codigo}
                onChange={(event) => setCodigo(event.target.value)}
                aria-invalid={!!errors.codigo}
                autoFocus
                placeholder="Ex.: L-01"
                className="font-mono"
              />
              {errors.codigo && (
                <p
                  data-ocid="linhas.codigo.error"
                  className="text-xs text-destructive"
                >
                  {errors.codigo}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="linha-descricao">
                Descrição <span className="text-destructive">*</span>
              </Label>
              <Input
                id="linha-descricao"
                data-ocid="linhas.descricao.input"
                value={descricao}
                onChange={(event) => setDescricao(event.target.value)}
                aria-invalid={!!errors.descricao}
                placeholder="Ex.: Linha de envase líquido"
              />
              {errors.descricao && (
                <p
                  data-ocid="linhas.descricao.error"
                  className="text-xs text-destructive"
                >
                  {errors.descricao}
                </p>
              )}
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                data-ocid="linhas.cancel_button"
                onClick={() => setDialogOpen(false)}
                disabled={isSaving}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                data-ocid="linhas.submit_button"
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
        title="Excluir linha"
        description={
          deleteTarget
            ? `Deseja excluir a linha "${deleteTarget.descricao}"? Esta ação não pode ser desfeita.`
            : undefined
        }
        isPending={deleteLinha.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}
