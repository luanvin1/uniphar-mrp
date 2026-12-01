import { PageHeader } from "@/components/layout/PageHeader";
import { Link } from "@tanstack/react-router";
import { Boxes, Factory, GitBranch, Package, Truck, Users } from "lucide-react";

const shortcuts = [
  { label: "Produtos", to: "/cadastros/produtos", icon: Package },
  { label: "Insumos", to: "/cadastros/insumos", icon: Boxes },
  { label: "Estruturas BOM", to: "/cadastros/estruturas-bom", icon: GitBranch },
  { label: "Fornecedores", to: "/cadastros/fornecedores", icon: Truck },
  {
    label: "Linhas de produção",
    to: "/cadastros/linhas-producao",
    icon: Factory,
  },
  { label: "Calendários", to: "/cadastros/calendarios", icon: Users },
] as const;

export function DashboardPage() {
  return (
    <div data-ocid="dashboard.page" className="space-y-6">
      <PageHeader
        eyebrow="Visão geral"
        title="Dashboard"
        description="Painel de indicadores do UNIPHAR MRP. Os módulos operacionais serão habilitados nas próximas entregas."
      />

      <section className="rounded-lg border border-border bg-card p-6 shadow-subtle">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Acesso rápido · Cadastros mestres
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
          {shortcuts.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                to={item.to}
                data-ocid={`dashboard.shortcut.${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="group flex items-center gap-3 rounded-md border border-border bg-background px-4 py-3 transition-colors hover:border-primary/40 hover:bg-muted/50"
              >
                <span className="flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Icon className="size-4" />
                </span>
                <span className="text-sm font-medium text-foreground">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="rounded-lg border border-dashed border-border bg-card px-6 py-12 text-center shadow-subtle">
        <h2 className="font-display text-lg font-semibold text-foreground">
          Indicadores em preparação
        </h2>
        <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
          Cards de indicadores, gráficos e alertas de MRP serão exibidos aqui
          quando os módulos de Vendas, Suprimentos e Produção estiverem
          disponíveis.
        </p>
      </section>
    </div>
  );
}
