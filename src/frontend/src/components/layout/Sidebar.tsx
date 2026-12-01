import { NAV_GROUPS, type NavGroup } from "@/components/layout/nav-config";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

function isGroupActive(group: NavGroup, pathname: string): boolean {
  if (group.to) {
    return group.to === "/" ? pathname === "/" : pathname.startsWith(group.to);
  }
  return (group.children ?? []).some((child) => pathname.startsWith(child.to));
}

function SidebarLink({
  to,
  label,
  icon: Icon,
  active,
  collapsed,
  nested = false,
}: {
  to: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  active: boolean;
  collapsed: boolean;
  nested?: boolean;
}) {
  return (
    <Link
      to={to}
      data-ocid={`nav.link.${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
      title={collapsed ? label : undefined}
      className={cn(
        "group relative flex items-center gap-2.5 rounded-md text-sm transition-colors",
        nested ? "py-1.5 pl-9 pr-2" : "px-2.5 py-2",
        active
          ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
          : "text-sidebar-foreground/75 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
        collapsed && !nested && "justify-center px-0",
      )}
    >
      {active && (
        <span className="absolute inset-y-1 left-0 w-0.5 rounded-full bg-sidebar-primary" />
      )}
      {Icon && <Icon className="size-4 shrink-0" />}
      {!collapsed && <span className="truncate">{label}</span>}
    </Link>
  );
}

export function Sidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    Cadastros: true,
  });

  return (
    <aside
      data-ocid="sidebar"
      className="fixed inset-y-0 left-0 z-30 flex w-16 flex-col border-r border-sidebar-border bg-gradient-sidebar lg:w-[264px]"
    >
      <div className="flex h-16 items-center gap-2.5 border-b border-sidebar-border px-3 lg:px-5">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-sidebar-primary font-display text-sm font-bold text-sidebar-primary-foreground">
          U
        </div>
        <div className="hidden min-w-0 lg:block">
          <p className="truncate font-display text-sm font-semibold tracking-tight text-sidebar-foreground">
            UNIPHAR MRP
          </p>
          <p className="text-[10px] uppercase tracking-wider text-sidebar-muted">
            Gestão industrial
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 py-3">
        {NAV_GROUPS.map((group) => {
          const active = isGroupActive(group, pathname);
          const Icon = group.icon;

          if (group.to) {
            return (
              <SidebarLink
                key={group.label}
                to={group.to}
                label={group.label}
                icon={Icon}
                active={active}
                collapsed={false}
              />
            );
          }

          const isOpen = openGroups[group.label] ?? active;
          return (
            <div key={group.label}>
              <button
                type="button"
                data-ocid={`nav.group.${group.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                onClick={() =>
                  setOpenGroups((prev) => ({
                    ...prev,
                    [group.label]: !isOpen,
                  }))
                }
                aria-expanded={isOpen}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors",
                  active
                    ? "text-sidebar-foreground"
                    : "text-sidebar-foreground/75 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                )}
              >
                <Icon className="size-4 shrink-0" />
                <span className="flex-1 truncate text-left">{group.label}</span>
                <ChevronDown
                  className={cn(
                    "size-3.5 shrink-0 transition-transform",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
              {isOpen && (
                <div className="mt-0.5 space-y-0.5">
                  {(group.children ?? []).map((child) => (
                    <SidebarLink
                      key={child.label}
                      to={child.to}
                      label={child.label}
                      icon={child.icon}
                      active={pathname.startsWith(child.to)}
                      collapsed={false}
                      nested
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
