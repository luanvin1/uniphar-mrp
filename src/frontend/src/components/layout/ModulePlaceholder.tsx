import { PageHeader } from "@/components/layout/PageHeader";
import { Construction } from "lucide-react";

/**
 * Shared placeholder for modules not yet implemented in this iteration.
 * Keeps the full menu navigable while the module is under construction.
 */
export function ModulePlaceholder({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div data-ocid="module_placeholder.page" className="space-y-6">
      <PageHeader eyebrow="Módulo" title={title} description={description} />
      <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border bg-card px-6 py-20 text-center shadow-subtle">
        <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Construction className="size-6" />
        </div>
        <h2 className="font-display text-lg font-semibold text-foreground">
          Módulo em preparação
        </h2>
        <p className="max-w-md text-sm text-muted-foreground">
          Este módulo faz parte da próxima entrega do UNIPHAR MRP. Os cadastros
          mestres já estão disponíveis no menu lateral.
        </p>
      </div>
    </div>
  );
}
