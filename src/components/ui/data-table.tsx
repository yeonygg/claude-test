"use client";

import { useState, type ReactNode } from "react";
import clsx from "clsx";

interface Column<T> {
  key: string;
  header: string;
  sortable?: boolean;
  render?: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  getRowKey: (row: T) => string;
  expandable?: boolean;
  renderExpanded?: (row: T) => ReactNode;
  className?: string;
}

type SortDirection = "asc" | "desc" | null;

function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  getRowKey,
  expandable = false,
  renderExpanded,
  className,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<SortDirection>(null);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  function handleSort(key: string) {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : sortDir === "desc" ? null : "asc");
      if (sortDir === "desc") setSortKey(null);
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  function toggleRow(key: string) {
    setExpandedRows((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  const sortedData = [...data];
  if (sortKey && sortDir) {
    sortedData.sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (aVal == null || bVal == null) return 0;
      const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      return sortDir === "asc" ? cmp : -cmp;
    });
  }

  return (
    <div className={clsx("overflow-x-auto", className)}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            {expandable && <th className="w-8" />}
            {columns.map((col) => (
              <th
                key={col.key}
                className={clsx(
                  "px-3 py-2 text-left font-medium text-muted",
                  col.sortable && "cursor-pointer select-none hover:text-foreground"
                )}
                onClick={col.sortable ? () => handleSort(col.key) : undefined}
              >
                <span className="inline-flex items-center gap-1">
                  {col.header}
                  {col.sortable && (
                    <span className="inline-flex flex-col text-[10px] leading-none">
                      <span className={sortKey === col.key && sortDir === "asc" ? "text-primary" : "text-muted-foreground/50"}>▲</span>
                      <span className={sortKey === col.key && sortDir === "desc" ? "text-primary" : "text-muted-foreground/50"}>▼</span>
                    </span>
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row) => {
            const key = getRowKey(row);
            const isExpanded = expandedRows.has(key);
            return (
              <RowGroup key={key}>
                <tr className="border-b border-border hover:bg-input/50 transition-colors">
                  {expandable && (
                    <td className="px-2 py-2">
                      <button
                        onClick={() => toggleRow(key)}
                        className="text-muted hover:text-foreground transition-colors"
                      >
                        <svg
                          className={clsx("h-4 w-4 transition-transform", isExpanded && "rotate-90")}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className="px-3 py-2 text-foreground">
                      {col.render ? col.render(row) : (row[col.key] as ReactNode)}
                    </td>
                  ))}
                </tr>
                {expandable && isExpanded && renderExpanded && (
                  <tr className="bg-input/30">
                    <td colSpan={columns.length + 1} className="px-3 py-3">
                      {renderExpanded(row)}
                    </td>
                  </tr>
                )}
              </RowGroup>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function RowGroup({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export { DataTable, type DataTableProps, type Column };
