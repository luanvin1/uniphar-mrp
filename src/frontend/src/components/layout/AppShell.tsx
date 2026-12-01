import type { AccessInfo } from "@/backend";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Toaster } from "@/components/ui/sonner";
import type { ReactNode } from "react";

/** Corporate shell: fixed navy sidebar + sticky header + content canvas. */
export function AppShell({
  access,
  children,
}: {
  access: AccessInfo;
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-background">
      <Sidebar />
      <div className="flex min-h-dvh flex-col pl-16 lg:pl-[264px]">
        <Header access={access} />
        <main
          data-ocid="app.content"
          className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 lg:px-8"
        >
          {children}
        </main>
      </div>
      <Toaster position="top-right" richColors closeButton />
    </div>
  );
}
