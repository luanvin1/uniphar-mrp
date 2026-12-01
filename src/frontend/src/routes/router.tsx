import { RequireSignIn } from "@/components/InternetIdentity";
import { AccessGate } from "@/components/auth/AccessGate";
import { SignInPanel } from "@/components/auth/SignInPanel";
import { AppShell } from "@/components/layout/AppShell";
import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";
import { useMyAccess } from "@/lib/access";
import { AdministracaoPage } from "@/pages/Administracao";
import { DashboardPage } from "@/pages/Dashboard";
import CalendariosPage from "@/pages/cadastros/Calendarios";
import EstruturasBomPage from "@/pages/cadastros/EstruturasBom";
import FornecedoresPage from "@/pages/cadastros/Fornecedores";
import InsumosPage from "@/pages/cadastros/Insumos";
import LinhasProducaoPage from "@/pages/cadastros/LinhasProducao";
import ProdutosPage from "@/pages/cadastros/Produtos";
import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

/** Approved shell: reads the caller's access to render header + admin area. */
function ShellLayout() {
  const { data: access } = useMyAccess();
  if (!access) return null;
  return (
    <AppShell access={access}>
      <Outlet />
    </AppShell>
  );
}

const rootRoute = createRootRoute({
  component: () => (
    <RequireSignIn fallback={<SignInPanel />}>
      <AccessGate>
        <Outlet />
      </AccessGate>
    </RequireSignIn>
  ),
});

const shellRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "_shell",
  component: ShellLayout,
});

function moduleRoute(path: string, title: string, description: string) {
  return createRoute({
    getParentRoute: () => shellRoute,
    path,
    component: () => (
      <ModulePlaceholder title={title} description={description} />
    ),
  });
}

const dashboardRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: "/",
  component: DashboardPage,
});

const vendasRoute = moduleRoute(
  "/vendas",
  "Vendas",
  "Pedidos de venda e carteira comercial.",
);
const planejamentoRoute = moduleRoute(
  "/planejamento",
  "Planejamento (PMP)",
  "Plano mestre de produção.",
);
const producaoRoute = moduleRoute(
  "/producao",
  "Produção",
  "Ordens de produção e apontamentos.",
);
const suprimentosRoute = moduleRoute(
  "/suprimentos",
  "Suprimentos",
  "Pedidos de compra, estoques, necessidades e MRP.",
);
const relatoriosRoute = moduleRoute(
  "/relatorios",
  "Relatórios",
  "Relatórios gerenciais e operacionais.",
);

const produtosRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: "/cadastros/produtos",
  component: ProdutosPage,
});
const insumosRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: "/cadastros/insumos",
  component: InsumosPage,
});
const estruturasBomRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: "/cadastros/estruturas-bom",
  component: EstruturasBomPage,
});
const fornecedoresRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: "/cadastros/fornecedores",
  component: FornecedoresPage,
});
const linhasProducaoRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: "/cadastros/linhas-producao",
  component: LinhasProducaoPage,
});
const calendariosRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: "/cadastros/calendarios",
  component: CalendariosPage,
});

function AdministracaoRouteComponent() {
  const { data: access } = useMyAccess();
  return <AdministracaoPage isAdmin={access?.role === "admin"} />;
}

const administracaoRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: "/administracao",
  component: AdministracaoRouteComponent,
});

const routeTree = rootRoute.addChildren([
  shellRoute.addChildren([
    dashboardRoute,
    vendasRoute,
    planejamentoRoute,
    producaoRoute,
    suprimentosRoute,
    relatoriosRoute,
    produtosRoute,
    insumosRoute,
    estruturasBomRoute,
    fornecedoresRoute,
    linhasProducaoRoute,
    calendariosRoute,
    administracaoRoute,
  ]),
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
