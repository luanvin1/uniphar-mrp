import { AccessStatus } from "@/backend";
import {
  PendingAccessScreen,
  RejectedAccessScreen,
} from "@/components/auth/AccessScreens";
import { useMyAccess } from "@/lib/access";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Resolves the caller's access record and renders the correct gate:
 * pending / rejected screens, or the approved app shell (children).
 * Must be mounted inside `RequireSignIn` so the actor is authenticated.
 */
export function AccessGate({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const { data: access, isLoading, isError, refetch } = useMyAccess();

  if (isLoading) {
    return (
      <div
        data-ocid="access.loading_state"
        className="flex min-h-dvh items-center justify-center bg-background text-muted-foreground"
      >
        <Loader2 className="size-6 animate-spin" />
      </div>
    );
  }

  if (isError || !access) {
    return (
      <div
        data-ocid="access.error_state"
        className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-background px-6 text-center"
      >
        <p className="font-display text-lg font-semibold text-foreground">
          Não foi possível verificar seu acesso
        </p>
        <p className="max-w-sm text-sm text-muted-foreground">
          Ocorreu um erro ao consultar seu cadastro. Tente novamente.
        </p>
        <button
          type="button"
          data-ocid="access.retry_button"
          onClick={() => void refetch()}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          Tentar novamente
        </button>
      </div>
    );
  }

  if (access.status === AccessStatus.pending) {
    return (
      <PendingAccessScreen
        onRetry={() => {
          void queryClient.invalidateQueries({ queryKey: ["access"] });
        }}
      />
    );
  }

  if (access.status === AccessStatus.rejected) {
    return <RejectedAccessScreen />;
  }

  return <>{children}</>;
}
