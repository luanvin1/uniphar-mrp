import {
  Boxes,
  CalendarDays,
  ClipboardList,
  Factory,
  FileBarChart,
  GitBranch,
  LayoutDashboard,
  type LucideIcon,
  Package,
  PackageSearch,
  Settings,
  ShoppingCart,
  Truck,
  Users,
  Warehouse,
} from "lucide-react";

export interface NavLeaf {
  label: string;
  to: string;
  icon?: LucideIcon;
}

export interface NavGroup {
  /** Group eyebrow label (uppercase). */
  label: string;
  icon: LucideIcon;
  /** Direct route when the group is a single link. */
  to?: string;
  /** Sub-items when the group expands. */
  children?: NavLeaf[];
}

/** Full navigation tree for the UNIPHAR MRP shell. */
export const NAV_GROUPS: NavGroup[] = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/" },
  { label: "Vendas", icon: ShoppingCart, to: "/vendas" },
  { label: "Planejamento (PMP)", icon: ClipboardList, to: "/planejamento" },
  { label: "Produção", icon: Factory, to: "/producao" },
  {
    label: "Cadastros",
    icon: Boxes,
    children: [
      { label: "Produtos", to: "/cadastros/produtos", icon: Package },
      { label: "Insumos", to: "/cadastros/insumos", icon: Boxes },
      {
        label: "Estruturas BOM",
        to: "/cadastros/estruturas-bom",
        icon: GitBranch,
      },
      {
        label: "Fornecedores",
        to: "/cadastros/fornecedores",
        icon: Truck,
      },
      {
        label: "Linhas de produção",
        to: "/cadastros/linhas-producao",
        icon: Factory,
      },
      {
        label: "Calendários",
        to: "/cadastros/calendarios",
        icon: CalendarDays,
      },
    ],
  },
  {
    label: "Suprimentos",
    icon: PackageSearch,
    children: [
      { label: "Pedidos de compra", to: "/suprimentos", icon: ShoppingCart },
      { label: "Estoques", to: "/suprimentos", icon: Warehouse },
      { label: "Necessidades", to: "/suprimentos", icon: ClipboardList },
      { label: "MRP", to: "/suprimentos", icon: PackageSearch },
      { label: "Eventos e Alterações", to: "/suprimentos", icon: GitBranch },
      { label: "Notificações", to: "/suprimentos", icon: Users },
      { label: "Histórico / LOG", to: "/suprimentos", icon: FileBarChart },
    ],
  },
  { label: "Relatórios", icon: FileBarChart, to: "/relatorios" },
  { label: "Administração", icon: Settings, to: "/administracao" },
];
