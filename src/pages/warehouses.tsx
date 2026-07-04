import { Plus } from "lucide-react";
import { createColumnHelper } from "@tanstack/react-table";
import { PageHeader } from "@/components/layout/page-header";
import { DataTable } from "@/components/tables/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TablePageSkeleton } from "@/components/ui/page-skeleton";
import { useLoading } from "@/hooks/use-loading";
import { mockWarehouses } from "@/lib/mock-data";
import type { Warehouse } from "@/types";

const columnHelper = createColumnHelper<Warehouse>();

const columns = [
  columnHelper.accessor("name", {
    header: "Warehouse",
    cell: ({ row }) => (
      <div>
        <p className="text-sm font-medium text-slate-900">{row.original.name}</p>
        <p className="text-xs text-slate-500">{row.original.location}</p>
      </div>
    ),
  }),
  columnHelper.accessor("manager", {
    header: "Manager",
    cell: ({ getValue }) => <span className="text-sm text-slate-600">{getValue()}</span>,
  }),
  columnHelper.accessor("capacity", {
    header: "Capacity (sq ft)",
    cell: ({ getValue }) => <span className="text-sm text-slate-600">{getValue().toLocaleString()}</span>,
  }),
  columnHelper.accessor("utilized", {
    header: "Utilization",
    cell: ({ getValue }) => {
      const util = getValue();
      return (
        <div className="flex items-center gap-2">
          <div className="w-20 h-1.5 rounded-full bg-slate-200 overflow-hidden">
            <div
              className={`h-full rounded-full ${
                util > 80 ? "bg-red-500" : util > 60 ? "bg-amber-500" : "bg-emerald-500"
              }`}
              style={{ width: `${util}%` }}
            />
          </div>
          <span className="text-sm text-slate-600">{util}%</span>
        </div>
      );
    },
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue();
      return <Badge variant={status === "active" ? "success" : "default"} size="sm">{status}</Badge>;
    },
  }),
];

export function WarehousesPage() {
  const isLoading = useLoading(400);

  if (isLoading) {
    return <TablePageSkeleton />;
  }

  return (
    <div>
      <PageHeader
        title="Warehouses"
        description="Manage storage locations and capacity"
        breadcrumbs={[
          { label: "Inventory", href: "/inventory" },
          { label: "Warehouses" },
        ]}
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            Add Warehouse
          </Button>
        }
      />
      <DataTable
        columns={columns}
        data={mockWarehouses}
        searchKey="name"
        searchPlaceholder="Search warehouses..."
      />
    </div>
  );
}
