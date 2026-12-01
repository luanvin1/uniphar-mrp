import type { AccessInfo } from "@/backend";
import { StatusBadge } from "@/components/layout/StatusBadge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Bell, LogOut, Search } from "lucide-react";

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "US";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function shortPrincipal(principal: string): string {
  if (principal.length <= 12) return principal;
  return `${principal.slice(0, 5)}…${principal.slice(-4)}`;
}

export function Header({ access }: { access: AccessInfo }) {
  const { clear } = useInternetIdentity();
  const queryClient = useQueryClient();

  const displayName = access.displayName?.trim() || "Usuário interno";
  const principalText = access.principal.toText();
  const department = access.department || "Sem departamento";

  const handleSignOut = () => {
    void queryClient.cancelQueries();
    queryClient.clear();
    clear();
  };

  return (
    <header
      data-ocid="header"
      className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-card px-4 lg:px-6"
    >
      <div className="relative hidden max-w-md flex-1 md:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          data-ocid="header.search_input"
          type="search"
          placeholder="Pesquisar..."
          aria-label="Pesquisar no sistema"
          className="h-9 bg-background pl-9"
        />
      </div>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          data-ocid="header.notifications_button"
          aria-label="Notificações"
          className="relative text-muted-foreground hover:text-foreground"
        >
          <Bell className="size-[18px]" />
          <span className="absolute right-2 top-2 size-1.5 rounded-full bg-destructive" />
        </Button>

        <div className="hidden h-6 w-px bg-border sm:block" />

        <div className="flex items-center gap-2.5">
          <div className="hidden text-right sm:block">
            <p className="max-w-[160px] truncate text-sm font-medium leading-tight text-foreground">
              {displayName}
            </p>
            <p className="font-mono text-[11px] leading-tight text-muted-foreground">
              {shortPrincipal(principalText)}
            </p>
          </div>
          <Avatar className="size-9 border border-border">
            <AvatarFallback className="bg-primary/10 font-display text-xs font-semibold text-primary">
              {initials(displayName)}
            </AvatarFallback>
          </Avatar>
          <StatusBadge tone="info" className="hidden md:inline-flex">
            {department}
          </StatusBadge>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          data-ocid="header.signout_button"
          aria-label="Sair"
          onClick={handleSignOut}
          className="text-muted-foreground hover:text-destructive"
        >
          <LogOut className="size-[18px]" />
        </Button>
      </div>
    </header>
  );
}
