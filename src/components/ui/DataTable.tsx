"use client";

import { useState, Fragment } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getExpandedRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
  type ExpandedState,
  type Row,
} from "@tanstack/react-table";
import {
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronRight as ChevronExpand,
  Search,
} from "lucide-react";

type ExpandableRow<TData> = Row<TData> & {
  getCanExpand: () => boolean;
  getIsExpanded: () => boolean;
  getToggleExpandedHandler: () => () => void;
};

type DataTableProps<TData> = {
  data: TData[];
  columns: ColumnDef<TData>[];
  globalFilter?: string;
  onGlobalFilterChange?: (value: string) => void;
  renderExpandedRow?: (row: ExpandableRow<TData>) => React.ReactNode;
  getRowCanExpand?: (row: ExpandableRow<TData>) => boolean;
  rowClassName?: (row: Row<TData>) => string;
};

export function DataTable<TData>({
  data,
  columns,
  globalFilter: externalGlobalFilter,
  onGlobalFilterChange,
  renderExpandedRow,
  getRowCanExpand,
  rowClassName,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [expanded, setExpanded] = useState<ExpandedState>({});
  const [internalGlobalFilter, setInternalGlobalFilter] = useState("");

  const globalFilter = externalGlobalFilter ?? internalGlobalFilter;
  const setGlobalFilter = onGlobalFilterChange ?? setInternalGlobalFilter;

  const hasExpansion = !!renderExpandedRow;

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnFilters,
      globalFilter,
      ...(hasExpansion && { expanded }),
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    ...(hasExpansion && { onExpandedChange: setExpanded }),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    ...(hasExpansion && {
      getExpandedRowModel: getExpandedRowModel(),
      getRowCanExpand: getRowCanExpand ?? (() => true),
    }),
    initialState: {
      pagination: { pageSize: 5 },
    },
  });

  return (
    <div className="space-y-4">
      {/* 🔍 Filtro global */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface/40"
        />
        <input
          type="text"
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          placeholder="Buscar en toda la tabla..."
          className="w-full md:max-w-xs rounded-xl border border-outline bg-surface pl-10 pr-4 py-2 text-body-medium text-on-surface placeholder:text-on-surface/40 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
        />
      </div>

      {/* Tabla con scroll horizontal en móvil */}
      <div className="rounded-xl border border-outline overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] md:min-w-0">
            {/* Encabezado en secondary */}
            <thead className="bg-secondary">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {hasExpansion && <th className="w-10" />}
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="text-label-large text-on-secondary text-left px-3 md:px-4 py-3 align-top"
                    >
                      {header.isPlaceholder ? null : (
                        <div className="space-y-2">
                          {/* Título + ordenación */}
                          <div
                            className={`flex items-center gap-1 ${
                              header.column.getCanSort()
                                ? "cursor-pointer select-none hover:text-on-secondary/80"
                                : ""
                            }`}
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                            {header.column.getCanSort() && (
                              <div className="flex flex-col -space-y-1">
                                <ChevronUp
                                  size={12}
                                  className={
                                    header.column.getIsSorted() === "asc"
                                      ? "text-on-secondary"
                                      : "text-on-secondary/40"
                                  }
                                />
                                <ChevronDown
                                  size={12}
                                  className={
                                    header.column.getIsSorted() === "desc"
                                      ? "text-on-secondary"
                                      : "text-on-secondary/40"
                                  }
                                />
                              </div>
                            )}
                          </div>

                          {/* 🔍 Filtro por columna (oculto en móvil) */}
                          {header.column.getCanFilter() && (
                            <input
                              type="text"
                              value={
                                (header.column.getFilterValue() as string) ?? ""
                              }
                              onChange={(e) =>
                                header.column.setFilterValue(e.target.value)
                              }
                              placeholder="Filtrar..."
                              className="hidden md:block w-full rounded-lg border border-on-secondary/20 bg-surface px-2 py-1 text-xs text-on-surface placeholder:text-on-surface/40 focus:outline-none focus:ring-1 focus:ring-on-secondary"
                            />
                          )}
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>

            {/* Filas */}
            <tbody className="divide-y divide-outline bg-surface">
              {table.getRowModel().rows.map((row) => (
                <Fragment key={row.id}>
                  <tr
                    className={`transition-colors ${
                      rowClassName ? rowClassName(row) : "hover:bg-primary/5"
                    }`}
                  >
                    {hasExpansion && (
                      <td className="px-2 py-3">
                        {row.getCanExpand() && (
                          <button
                            onClick={row.getToggleExpandedHandler()}
                            className="p-2 md:p-1 rounded-lg text-on-surface/60 hover:text-primary hover:bg-primary/10 transition-colors"
                            aria-expanded={row.getIsExpanded()}
                          >
                            <ChevronExpand
                              size={18}
                              className={`transition-transform ${
                                row.getIsExpanded() ? "rotate-90" : ""
                              }`}
                            />
                          </button>
                        )}
                      </td>
                    )}
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="px-3 md:px-4 py-3 text-body-medium text-on-surface"
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                  {hasExpansion && row.getIsExpanded() && (
                    <tr className="bg-surface">
                      <td
                        colSpan={
                          row.getVisibleCells().length + (hasExpansion ? 1 : 0)
                        }
                      >
                        {renderExpandedRow(row as ExpandableRow<TData>)}
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Paginación responsive */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="text-body-medium text-on-surface/60">
          Página {table.getState().pagination.pageIndex + 1} de{" "}
          {table.getPageCount()}
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="p-2.5 md:p-2 rounded-xl text-on-surface/70 hover:text-primary hover:bg-primary/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="p-2.5 md:p-2 rounded-xl text-on-surface/70 hover:text-primary hover:bg-primary/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
