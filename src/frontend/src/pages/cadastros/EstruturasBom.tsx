import type {
  BomComponente,
  EstruturaBom,
  Id,
  Insumo,
  Produto,
} from "@/backend";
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
  useBoms,
  useDeleteBom,
  useInsumos,
  useProdutos,
  useSaveBom,
} from "@/lib/cadastros";
import { Link } from "@tanstack/react-router";
import { Boxes, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

interface ComponenteDraft {
  key: string;
  insumoId: string;
  quantidade: string;
}

let draftSeq = 0;
function newComponente(insumoId = "", quantidade = "1"): ComponenteDraft {
  draftSeq += 1;
  return { key: `comp-${draftSeq}`, insumoId, quantidade };
}

function produtoLabel(p: Produto) {
  return `${p.codigo} — ${p.descricao}`;
}
function insumoLabel(i: Insumo) {
  return `${i.codigo} — ${i.descricao}`;
}

export default function EstruturasBomPage() {
  const { data: boms = [], isLoading } = useBoms();
  const { data: produtos = [] } = useProdutos();
  const { data: insumos = [] } = useInsumos();
  const saveBom = useSaveBom();
  const deleteBom = useDeleteBom();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<EstruturaBom | null>(null);
  const [produtoId, setProdutoId] = useState("");
  const [componentes, setComponentes] = useState<ComponenteDraft[]>([
    newComponente(),
  ]);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<EstruturaBom | null>(null);

  const produtoById = useMemo(() => {
    const map = new Map<string, Produto>();
    for (const p of produtos) map.set(p.id.toString(), p);
    return map;
  }, [produtos]);
  const semCadastros = produtos.length === 0 || insumos.length === 0;

  function openNew() {
    setEditing(null);
    setProdutoId("");
    setComponentes([newComponente()]);
    setFormError(null);
    setDialogOpen(true);
  }

  function openEdit(bom: EstruturaBom) {
    setEditing(bom);
    setProdutoId(bom.produtoId.toString());
    setComponentes(
      bom.componentes.length > 0
        ? bom.componentes.map((c) =>
            newComponente(c.insumoId.toString(), c.quantidade.toString()),
          )
        : [newComponente()],
    );
    setFormError(null);
    setDialogOpen(true);
  }

  function updateComponente(key: string, patch: Partial<ComponenteDraft>) {
    setComponentes((rows) =>
      rows.map((row) => (row.key === key ? { ...row, ...patch } : row)),
    );
  }

  function removeComponente(key: string) {
    setComponentes((rows) => rows.filter((row) => row.key !== key));
  }

  function handleSubmit() {
    setFormError(null);
    if (!produtoId) {
      setFormError("Selecione um produto.");
      return;
    }
    const validos = componentes.filter((c) => c.insumoId !== "");
    if (validos.length === 0) {
      setFormError("Selecione ao menos um insumo.");
      return;
    }
    const vistos = new Set<string>();
    const payload: BomComponente[] = [];
    for (const c of validos) {
      if (vistos.has(c.insumoId)) {
        setFormError(
          "Um insumo não pode aparecer mais de uma vez na estrutura.",
        );
        return;
      }
      vistos.add(c.insumoId);
      const qtd = Number(c.quantidade);
      if (!Number.isFinite(qtd) || qtd < 1) {
        setFormError(
          "Informe uma quantidade válida (mínimo 1) para cada insumo.",
        );
        return;
      }
      payload.push({
        insumoId: BigInt(c.insumoId),
        quantidade: BigInt(Math.floor(qtd)),
      });
    }

    saveBom.mutate(
      { produtoId: BigInt(produtoId), componentes: payload },
      {
        onSuccess: () => {
          toast.success("Estrutura salva");
          setDialogOpen(false);
        },
        onError: (error) => {
          setFormError(
            error instanceof Error && error.message
              ? error.message
              : "Não foi possível salvar a estrutura.",
          );
        },
      },
    );
  }

  function handleDelete() {
    if (!deleteTarget) return;
    deleteBom.mutate(deleteTarget.produtoId, {
      onSuccess: () => {
        toast.success("Estrutura excluída");
        setDeleteTarget(null);
      },
      onError: (error) => {
        toast.error(
          error instanceof Error && error.message
            ? error.message
            : "Não foi possível excluir a estrutura.",
        );
      },
    });
  }

  const columns: DataTableColumn<EstruturaBom>[] = [
    {
      key: "produto",
      header: "Produto",
      cell: (bom) => {
        const produto = produtoById.get(bom.produtoId.toString());
        return (
          <div className="min-w-0">
            <span className="font-mono text-xs text-muted-foreground">
              {produto?.codigo ?? "—"}
            </span>
            <p className="truncate font-medium text-foreground">
              {produto?.descricao ?? "Produto removido"}
            </p>
          </div>
        );
      },
    },
    {
      key: "componentes",
      header: "Componentes",
      align: "right",
      cell: (bom) => (
        <span className="font-mono text-sm tabular-nums text-foreground">
          {bom.componentes.length}
        </span>
      ),
    },
    {
      key: "acoes",
      header: "Ações",
      align: "right",
      cell: (bom) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Editar"
            data-ocid="bom.edit_button"
            onClick={() => openEdit(bom)}
          >
            <Pencil />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Excluir"
            data-ocid="bom.delete_button"
            className="text-muted-foreground hover:text-destructive"
            onClick={() => setDeleteTarget(bom)}
          >
            <Trash2 />
          </Button>
        </div>
      ),
    },
  ];

  const deleteProduto = deleteTarget
    ? produtoById.get(deleteTarget.produtoId.toString())
    : undefined;

  return (
    <div data-ocid="bom.page" className="space-y-6">
      <PageHeader
        eyebrow="Cadastros"
        title="Estruturas BOM"
        description="Composição de insumos por produto."
        action={
          <Button
            type="button"
            data-ocid="bom.open_modal_button"
            onClick={openNew}
          >
            <Plus />
            Nova estrutura
          </Button>
        }
      />

      <div className="rounded-lg border border-border bg-card shadow-subtle">
        <DataTable
          ocid="bom.table"
          columns={columns}
          rows={boms}
          getRowId={(bom) => bom.id.toString()}
          isLoading={isLoading}
          emptyState={
            <EmptyState
              icon={<Boxes />}
              title="Nenhuma estrutura cadastrada"
              description="Monte a estrutura de um produto a partir dos insumos cadastrados."
              action={
                <Button
                  type="button"
                  data-ocid="bom.empty_state.button"
                  onClick={openNew}
                >
                  <Plus />
                  Nova estrutura
                </Button>
              }
            />
          }
        />
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          data-ocid="bom.dialog"
          className="max-h-[90vh] overflow-y-auto sm:max-w-2xl"
        >
          <DialogHeader>
            <DialogTitle className="font-display">
              {editing ? "Editar estrutura BOM" : "Nova estrutura BOM"}
            </DialogTitle>
            <DialogDescription>
              Selecione o produto e defina os insumos e quantidades que compõem
              sua estrutura.
            </DialogDescription>
          </DialogHeader>

          {semCadastros ? (
            <div
              data-ocid="bom.dialog.empty_state"
              className="space-y-3 rounded-md border border-border bg-muted/40 p-4 text-sm text-muted-foreground"
            >
              <p>
                Para montar uma estrutura BOM é preciso ter um produto e ao
                menos um insumo cadastrados.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/cadastros/produtos"
                  data-ocid="bom.dialog.produtos_link"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Cadastrar produtos
                </Link>
                <Link
                  to="/cadastros/insumos"
                  data-ocid="bom.dialog.insumos_link"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Cadastrar insumos
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="bom-produto">Produto</Label>
                <Select
                  value={produtoId}
                  onValueChange={setProdutoId}
                  disabled={!!editing}
                >
                  <SelectTrigger
                    id="bom-produto"
                    data-ocid="bom.produto.select"
                    className="w-full"
                  >
                    <SelectValue placeholder="Selecione um produto" />
                  </SelectTrigger>
                  <SelectContent>
                    {produtos.map((p) => (
                      <SelectItem key={p.id.toString()} value={p.id.toString()}>
                        {produtoLabel(p)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Componentes</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    data-ocid="bom.add_componente_button"
                    onClick={() =>
                      setComponentes((rows) => [...rows, newComponente()])
                    }
                  >
                    <Plus />
                    Adicionar insumo
                  </Button>
                </div>

                <div className="space-y-2">
                  {componentes.length === 0 && (
                    <p className="rounded-md border border-dashed border-border px-3 py-4 text-center text-sm text-muted-foreground">
                      Nenhum insumo adicionado. Use "Adicionar insumo".
                    </p>
                  )}
                  {componentes.map((row, index) => (
                    <div
                      key={row.key}
                      data-ocid={`bom.componente.${index + 1}`}
                      className="flex items-end gap-2"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <Label
                          htmlFor={`bom-insumo-${row.key}`}
                          className="text-xs text-muted-foreground"
                        >
                          Insumo
                        </Label>
                        <Select
                          value={row.insumoId}
                          onValueChange={(value) =>
                            updateComponente(row.key, { insumoId: value })
                          }
                        >
                          <SelectTrigger
                            id={`bom-insumo-${row.key}`}
                            data-ocid={`bom.insumo.select.${index + 1}`}
                            className="w-full"
                          >
                            <SelectValue placeholder="Selecione um insumo" />
                          </SelectTrigger>
                          <SelectContent>
                            {insumos.map((i) => (
                              <SelectItem
                                key={i.id.toString()}
                                value={i.id.toString()}
                              >
                                {insumoLabel(i)}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="w-28 space-y-1">
                        <Label
                          htmlFor={`bom-qtd-${row.key}`}
                          className="text-xs text-muted-foreground"
                        >
                          Quantidade
                        </Label>
                        <Input
                          id={`bom-qtd-${row.key}`}
                          data-ocid={`bom.quantidade.input.${index + 1}`}
                          type="number"
                          min={1}
                          step={1}
                          value={row.quantidade}
                          onChange={(event) =>
                            updateComponente(row.key, {
                              quantidade: event.target.value,
                            })
                          }
                          className="font-mono tabular-nums"
                        />
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="Remover"
                        data-ocid={`bom.remove_componente_button.${index + 1}`}
                        className="text-muted-foreground hover:text-destructive"
                        onClick={() => removeComponente(row.key)}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {formError && (
                <p
                  data-ocid="bom.error_state"
                  role="alert"
                  className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                >
                  {formError}
                </p>
              )}
            </div>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              data-ocid="bom.cancel_button"
              onClick={() => setDialogOpen(false)}
            >
              Cancelar
            </Button>
            <Button
              type="button"
              data-ocid="bom.submit_button"
              disabled={semCadastros || saveBom.isPending}
              onClick={handleSubmit}
            >
              {saveBom.isPending && <Loader2 className="animate-spin" />}
              Salvar estrutura
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDeleteDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Excluir estrutura"
        description={
          deleteProduto
            ? `A estrutura do produto ${deleteProduto.codigo} — ${deleteProduto.descricao} será removida. Esta ação não pode ser desfeita.`
            : "Esta estrutura será removida. Esta ação não pode ser desfeita."
        }
        confirmLabel="Excluir"
        isPending={deleteBom.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}
