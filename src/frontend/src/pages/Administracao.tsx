import type { AccessRecord } from "@/backend";
import { AccessStatus } from "@/backend";
import { EmptyState } from "@/components/layout/EmptyState";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatusBadge } from "@/components/layout/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useAccessRequests,
  useApproveAccess,
  useDepartments,
  useRejectAccess,
} from "@/lib/access";
import { Check, Loader2, ShieldCheck, X } from "lucide-react";
import { useState } from "react";

function shortPrincipal(principal: string): string {
  if (principal.length <= 14) return principal;
  return `${principal.slice(0, 6)}…${principal.slice(-5)}`;
}

function statusBadge(status: AccessStatus) {
  if (status === AccessStatus.approved)
    return <StatusBadge tone="success">Aprovado</StatusBadge>;
  if (status === AccessStatus.rejected)
    return <StatusBadge tone="danger">Rejeitado</StatusBadge>;
  return <StatusBadge tone="warning">Pendente</StatusBadge>;
}

function RequestRow({ record }: { record: AccessRecord }) {
  const { data: departments = [] } = useDepartments();
  const approve = useApproveAccess();
  const reject = useRejectAccess();
  const [department, setDepartment] = useState<string>("");

  const principalText = record.principal.toText();
  const isPending = record.status === AccessStatus.pending;
  const busy = approve.isPending || reject.isPending;

  return (
    <div
      data-ocid="admin.request_row"
      className="flex flex-col gap-3 border-b border-border/70 px-4 py-3 last:border-b-0 md:flex-row md:items-center md:justify-between"
    >
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-foreground">
          {record.displayName?.trim() || "Usuário sem nome"}
        </p>
        <p className="font-mono text-[11px] text-muted-foreground">
          {shortPrincipal(principalText)}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {statusBadge(record.status)}
        {record.department && (
          <span className="text-xs text-muted-foreground">
            {record.department}
          </span>
        )}

        {isPending && (
          <>
            <Select value={department} onValueChange={setDepartment}>
              <SelectTrigger
                data-ocid="admin.department_select"
                className="h-8 w-[180px] text-xs"
              >
                <SelectValue placeholder="Departamento" />
              </SelectTrigger>
              <SelectContent>
                {departments.map((dep) => (
                  <SelectItem key={dep} value={dep}>
                    {dep}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              type="button"
              size="sm"
              data-ocid="admin.approve_button"
              disabled={!department || busy}
              onClick={() =>
                approve.mutate({ target: record.principal, department })
              }
            >
              {approve.isPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Check className="size-4" />
              )}
              Aprovar
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-ocid="admin.reject_button"
              disabled={busy}
              onClick={() => reject.mutate(record.principal)}
              className="text-destructive hover:text-destructive"
            >
              {reject.isPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <X className="size-4" />
              )}
              Rejeitar
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

export function AdministracaoPage({ isAdmin }: { isAdmin: boolean }) {
  const { data: records = [], isLoading } = useAccessRequests(isAdmin);
  const pending = records.filter((r) => r.status === AccessStatus.pending);

  return (
    <div data-ocid="admin.page" className="space-y-6">
      <PageHeader
        eyebrow="Governança"
        title="Administração"
        description="Aprovação de acessos e atribuição de departamentos da equipe interna."
      />

      {!isAdmin ? (
        <div
          data-ocid="admin.readonly_note"
          className="flex items-start gap-3 rounded-lg border border-border bg-card p-5 shadow-subtle"
        >
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
          <div>
            <p className="text-sm font-medium text-foreground">
              Área restrita a administradores
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Você pode consultar esta área, mas apenas administradores podem
              aprovar ou rejeitar solicitações de acesso.
            </p>
          </div>
        </div>
      ) : (
        <section className="overflow-hidden rounded-lg border border-border bg-card shadow-subtle">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Solicitações de acesso
            </p>
            <StatusBadge tone={pending.length > 0 ? "warning" : "neutral"}>
              {pending.length} pendente{pending.length === 1 ? "" : "s"}
            </StatusBadge>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-12 text-muted-foreground">
              <Loader2 className="size-5 animate-spin" />
            </div>
          ) : records.length === 0 ? (
            <EmptyState
              icon={<ShieldCheck />}
              title="Nenhuma solicitação"
              description="Quando novos usuários entrarem com Internet Identity, as solicitações aparecerão aqui."
            />
          ) : (
            <div>
              {records.map((record) => (
                <RequestRow key={record.principal.toText()} record={record} />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
