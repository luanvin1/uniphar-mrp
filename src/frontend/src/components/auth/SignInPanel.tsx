import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Loader2, ShieldCheck } from "lucide-react";

/** Branded sign-in panel: navy blueprint panel + white sign-in card. */
export function SignInPanel() {
  const { login, isInitializing, isLoggingIn, isLoginError } =
    useInternetIdentity();
  const disabled = isInitializing || isLoggingIn;

  return (
    <div className="grid min-h-dvh grid-cols-1 bg-background lg:grid-cols-[1.1fr_1fr]">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-sidebar p-12 lg:flex">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-md bg-sidebar-primary font-display text-lg font-bold text-sidebar-primary-foreground">
            U
          </div>
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-sidebar-foreground">
              UNIPHAR MRP
            </p>
            <p className="text-[11px] uppercase tracking-wider text-sidebar-muted">
              Gestão industrial
            </p>
          </div>
        </div>
        <div className="relative max-w-md">
          <h2 className="font-display text-3xl font-semibold leading-tight text-sidebar-foreground">
            Planejamento de materiais com precisão industrial.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-sidebar-foreground/70">
            Cadastros mestres, estruturas BOM e planejamento integrados em uma
            única plataforma corporativa, restrita à equipe interna aprovada.
          </p>
        </div>
        <p className="relative text-[11px] uppercase tracking-wider text-sidebar-muted">
          Acesso restrito · Internet Identity
        </p>
      </div>

      <div className="flex items-center justify-center px-6 py-12">
        <div
          data-ocid="auth.panel"
          className="w-full max-w-sm rounded-lg border border-border bg-card p-8 shadow-subtle"
        >
          <div className="mb-6 flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
            <ShieldCheck className="size-5" />
          </div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            Acessar o UNIPHAR MRP
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Entre com sua Internet Identity corporativa. O acesso é liberado
            após aprovação de um administrador.
          </p>

          <Button
            type="button"
            data-ocid="auth.signin_button"
            onClick={() => login()}
            disabled={disabled}
            className="mt-6 h-11 w-full"
          >
            {disabled && <Loader2 className="size-4 animate-spin" />}
            {isInitializing
              ? "Carregando…"
              : isLoggingIn
                ? "Entrando…"
                : "Entrar com Internet Identity"}
          </Button>

          {isLoginError && (
            <p
              role="alert"
              data-ocid="auth.error_state"
              className="mt-3 text-sm text-destructive"
            >
              Não foi possível concluir o login. Tente novamente.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
