import type { Calendario, CalendarioInput } from "@/backend";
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
  useCalendarios,
  useCreateCalendario,
  useDeleteCalendario,
  useUpdateCalendario,
} from "@/lib/cadastros";
import { CalendarDays, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type FormErrors = { nome?: string; diasUteis?: string; horasPorDia?: string };

export default function CalendariosPage() {
  const { data: calendarios = [], isLoading } = useCalendarios();
  const createCalendario = useCreateCalendario();
  const updateCalendario = useUpdateCalendario();
  const deleteCalendario = useDeleteCalendario();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Calendario | null>(null);
  const [nome, setNome] = useState("");
  const [diasUteis, setDiasUteis] = useState("5");
  const [horasPorDia, setHorasPorDia] = useState("8");
  const [errors, setErrors] = useState<FormErrors>({});
  const [deleteTarget, setDeleteTarget] = useState<Calendario | null>(null);

  const isSaving = createCalendario.isPending || updateCalendario.isPending;

  function openCreate() {
    setEditing(null);
    setNome("");
    setDiasUteis("5");
    setHorasPorDia("8");
    setErrors({});
    setDialogOpen(true);
  }

  function openEdit(calendario: Calendario) {
    setEditing(calendario);
    setNome(calendario.nome);
    setDiasUteis(calendario.diasUteis.toString());
    setHorasPorDia(calendario.horasPorDia.toString());
    setErrors({});
    setDialogOpen(true);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    if (!nome.trim()) nextErrors.nome = "Informe o nome do calendário.";

    const dias = Number(diasUteis);
    if (!Number.isInteger(dias) || dias < 1 || dias > 7) {
      nextErrors.diasUteis = "Informe um valor entre 1 e 7 dias.";
    }

    const horas = Number(horasPorDia);
    if (!Number.isInteger(horas) || horas < 1 || horas > 24) {
      nextErrors.horasPorDia = "Informe um valor entre 1 e 24 horas.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const input: CalendarioInput = {
      nome: nome.trim(),
      diasUteis: BigInt(dias),
      horasPorDia: BigInt(horas),
    };

    if (editing) {
      updateCalendario.mutate(
        { id: editing.id, input },
        {
          onSuccess: () => {
            toast.success("Calendário atualizado");
            setDialogOpen(false);
          },
          onError: (error) => toast.error(error.message),
        },
      );
    } else {
      createCalendario.mutate(input, {
        onSuccess: () => {
          toast.success("Calendário criado");
          setDialogOpen(false);
        },
        onError: (error) => toast.error(error.message),
      });
    }
  }

  function handleDelete() {
    if (!deleteTarget) return;
    deleteCalendario.mutate(deleteTarget.id, {
      onSuccess: () => {
        toast.success("Calendário excluído");
        setDeleteTarget(null);
      },
      onError: (error) => toast.error(error.message),
    });
  }

  const columns: DataTableColumn<Calendario>[] = [
    {
      key: "nome",
      header: "Nome",
      cell: (row) => (
        <span className="font-medium text-foreground">{row.nome}</span>
      ),
    },
    {
      key: "diasUteis",
      header: "Dias úteis",
      align: "right",
      className: "w-[140px]",
      cell: (row) => (
        <span className="font-mono text-[13px] text-foreground">
          {row.diasUteis.toString()}
        </span>
      ),
    },
    {
      key: "horasPorDia",
      header: "Horas por dia",
      align: "right",
      className: "w-[160px]",
      cell: (row) => (
        <span className="font-mono text-[13px] text-foreground">
          {row.horasPorDia.toString()} h
        </span>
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
            data-ocid="calendarios.edit_button"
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
            data-ocid="calendarios.delete_button"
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
    <div data-ocid="calendarios.page" className="space-y-6">
      <PageHeader
        eyebrow="Cadastros"
        title="Calendários"
        description="Jornadas de trabalho usadas no planejamento."
        action={
          <Button
            type="button"
            data-ocid="calendarios.primary_button"
            onClick={openCreate}
          >
            <Plus className="size-4" />
            Novo calendário
          </Button>
        }
      />

      <Card className="overflow-hidden rounded-lg border-border shadow-none">
        <DataTable
          ocid="calendarios.table"
          columns={columns}
          rows={calendarios}
          getRowId={(row) => row.id.toString()}
          isLoading={isLoading}
          emptyState={
            <EmptyState
              icon={<CalendarDays />}
              title="Nenhum calendário cadastrado"
              description="Cadastre o primeiro calendário de trabalho."
              action={
                <Button
                  type="button"
                  data-ocid="calendarios.empty_state.button"
                  onClick={openCreate}
                >
                  <Plus className="size-4" />
                  Novo calendário
                </Button>
              }
            />
          }
        />
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent data-ocid="calendarios.dialog" className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">
              {editing ? "Editar calendário" : "Novo calendário"}
            </DialogTitle>
            <DialogDescription>
              Defina a jornada de trabalho usada no planejamento.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="calendario-nome">
                Nome <span className="text-destructive">*</span>
              </Label>
              <Input
                id="calendario-nome"
                data-ocid="calendarios.nome.input"
                value={nome}
                onChange={(event) => setNome(event.target.value)}
                aria-invalid={!!errors.nome}
                autoFocus
                placeholder="Ex.: Jornada administrativa"
              />
              {errors.nome && (
                <p
                  data-ocid="calendarios.nome.error"
                  className="text-xs text-destructive"
                >
                  {errors.nome}
                </p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="calendario-dias">Dias úteis</Label>
                <Input
                  id="calendario-dias"
                  data-ocid="calendarios.dias_uteis.input"
                  type="number"
                  min={1}
                  max={7}
                  value={diasUteis}
                  onChange={(event) => setDiasUteis(event.target.value)}
                  aria-invalid={!!errors.diasUteis}
                  className="font-mono"
                />
                {errors.diasUteis && (
                  <p
                    data-ocid="calendarios.dias_uteis.error"
                    className="text-xs text-destructive"
                  >
                    {errors.diasUteis}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="calendario-horas">Horas por dia</Label>
                <Input
                  id="calendario-horas"
                  data-ocid="calendarios.horas_por_dia.input"
                  type="number"
                  min={1}
                  max={24}
                  value={horasPorDia}
                  onChange={(event) => setHorasPorDia(event.target.value)}
                  aria-invalid={!!errors.horasPorDia}
                  className="font-mono"
                />
                {errors.horasPorDia && (
                  <p
                    data-ocid="calendarios.horas_por_dia.error"
                    className="text-xs text-destructive"
                  >
                    {errors.horasPorDia}
                  </p>
                )}
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                data-ocid="calendarios.cancel_button"
                onClick={() => setDialogOpen(false)}
                disabled={isSaving}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                data-ocid="calendarios.submit_button"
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
        title="Excluir calendário"
        description={
          deleteTarget
            ? `Deseja excluir o calendário "${deleteTarget.nome}"? Esta ação não pode ser desfeita.`
            : undefined
        }
        isPending={deleteCalendario.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}
