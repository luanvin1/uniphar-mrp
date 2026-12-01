import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Clock, LogOut, RefreshCw, ShieldX } from "lucide-react";

function useSignOut() {
  const { clear } = useInternetIdentity();
  const queryClient = useQueryClient();
  return () => {
    void queryClient.cancelQueries();
    queryClient.clear();
    clear();
  };
}

function AccessScreen({
  icon,
  tone,
  title,
  children,
  actions,
  ocid,
}: {
  icon: React.ReactNode;
  tone: "warning" | "danger";
  title: string;
  children: React.ReactNode;
  actions: React.ReactNode;
  ocid: string;
}) {
  const toneClass =
    tone === "warning"
      ? "bg-warning/15 text-warning-foreground"
      : "bg-destructive/12 text-destructive";
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-6 py-12">
      <div
        data-ocid={ocid}
        className="w-full max-w-md rounded-lg border border-border bg-card p-8 text-center shadow-subtle"
      >
        <div
          className={`mx-auto mb-5 flex size-12 items-center justify-center rounded-full ${toneClass}`}
        >
          {icon}
        </div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">
          {title}
        </h1>
        <div className="mt-2 space-y-2 text-sm text-muted-foreground">
          {children}
        </div>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          {actions}
        </div>
      </div>
    </div>
  );
}

/** Shown while the caller's access record is #pending. */
export function PendingAccessScreen({ onRetry }: { onRetry: () => void }) {
  const signOut = useSignOut();
  return (
    <AccessScreen
      ocid="access.pending_state"
      tone="warning"
      icon={<Clock className="size-6" />}
      title="Aguardando aprovação"
      actions={
        <>
          <Button
            type="button"
            variant="outline"
            data-ocid="access.retry_button"
            onClick={onRetry}
          >
            <RefreshCw className="size-4" />
            Verificar novamente
          </Button>
          <Button
            type="button"
            variant="ghost"
            data-ocid="access.signout_button"
            onClick={signOut}
          >
            <LogOut className="size-4" />
            Sair
          </Button>
        </>
      }
    >
      <p>
        Seu acesso foi registrado e está pendente. Um administrador precisa
        aprovar sua entrada e definir seu departamento antes que você possa
        acessar os dados da empresa.
      </p>
      <p className="text-xs">
        Assim que aprovado, clique em “Verificar novamente”.
      </p>
    </AccessScreen>
  );
}

/** Shown when the caller's access record is #rejected. */
export function RejectedAccessScreen() {
  const signOut = useSignOut();
  return (
    <AccessScreen
      ocid="access.rejected_state"
      tone="danger"
      icon={<ShieldX className="size-6" />}
      title="Acesso negado"
      actions={
        <Button
          type="button"
          variant="outline"
          data-ocid="access.signout_button"
          onClick={signOut}
        >
          <LogOut className="size-4" />
          Sair
        </Button>
      }
    >
      <p>
        Seu acesso ao UNIPHAR MRP não foi autorizado. Se você acredita que isso
        é um engano, entre em contato com o administrador do sistema.
      </p>
    </AccessScreen>
  );
}
