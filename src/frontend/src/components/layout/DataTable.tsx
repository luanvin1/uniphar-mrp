import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export interface DataTableColumn<T> {
  /** Stable column key. */
  key: string;
  header: ReactNode;
  /** Cell renderer for a row. */
  cell: (row: T) => ReactNode;
  /** Right-align numeric / mono columns. */
  align?: "left" | "right";
  /** Extra classes for header + cells. */
  className?: string;
}

/**
 * Dense data table with sticky header, hover rows and a loading skeleton.
 * Rows are keyed by `getRowId` so identity stays stable across refetches.
 */
export function DataTable<T>({
  columns,
  rows,
  getRowId,
  isLoading = false,
  emptyState,
  ocid = "table",
}: {
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowId: (row: T) => string;
  isLoading?: boolean;
  emptyState?: ReactNode;
  ocid?: string;
}) {
  if (isLoading) {
    const skeletonIds = Array.from({ length: 6 }, (_, i) => `skeleton-${i}`);
    return (
      <div data-ocid={`${ocid}.loading_state`} className="p-4">
        <div className="space-y-2">
          {skeletonIds.map((id) => (
            <Skeleton key={id} className="h-11 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (rows.length === 0 && emptyState) {
    return <>{emptyState}</>;
  }

  return (
    <div className="overflow-x-auto">
      <Table data-ocid={ocid}>
        <TableHeader>
          <TableRow className="border-b border-border hover:bg-transparent">
            {columns.map((col) => (
              <TableHead
                key={col.key}
                className={cn(
                  "h-10 whitespace-nowrap bg-muted/60 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
                  col.align === "right" && "text-right",
                  col.className,
                )}
              >
                {col.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow
              key={getRowId(row)}
              data-ocid={`${ocid}.row.${index + 1}`}
              className="border-b border-border/70 transition-colors hover:bg-muted/40"
            >
              {columns.map((col) => (
                <TableCell
                  key={col.key}
                  className={cn(
                    "h-[52px] py-2 text-sm text-foreground",
                    col.align === "right" && "text-right",
                    col.className,
                  )}
                >
                  {col.cell(row)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
