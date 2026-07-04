import { Plus } from "lucide-react";
import { createColumnHelper } from "@tanstack/react-table";
import { PageHeader } from "@/components/layout/page-header";
import { DataTable } from "@/components/tables/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TablePageSkeleton } from "@/components/ui/page-skeleton";
import { useLoading } from "@/hooks/use-loading";
import { mockSuppliers } from "@/lib/mock-data";
import type { Supplier } from "@/types";

const columnHelper = createColumnHelper<Supplier>();

const columns = [
  columnHelper.accessor("name", {
    header: "Supplier",
    cell: ({ row }) => (
      <div>
        <p className="text-sm font-medium text-slate-900">{row.original.name}</p>
        <p className="text-xs text-slate-500">{row.original.contact}</p>
      </div>
    ),
  }),
  columnHelper.accessor("email", {
    header: "Email",
    cell: ({ getValue }) => <span className="text-sm text-slate-600">{getValue()}</span>,
  }),
  columnHelper.accessor("phone", {
    header: "Phone",
    cell: ({ getValue }) => <span className="text-sm text-slate-500">{getValue()}</span>,
  }),
  columnHelper.accessor("category", {
    header: "Category",
    cell: ({ getValue }) => (
      <Badge variant="outline" size="sm">{getValue()}</Badge>
    ),
  }),
  columnHelper.accessor("leadTime", {
    header: "Lead Time",
    cell: ({ getValue }) => <span className="text-sm text-slate-600">{getValue()} days</span>,
  }),
  columnHelper.accessor("reliability", {
    header: "Reliability",
    cell: ({ getValue }) => (
      <div className="flex items-center gap-2">
        <div className="w-16 h-1.5 rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full rounded-full bg-emerald-500"
            style={{ width: `${getValue()}%` }}
          />
        </div>
        <span className="text-sm text-slate-600">{getValue()}%</span>
      </div>
    ),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue();
      return <Badge variant={status === "active" ? "success" : "default"} size="sm">{status}</Badge>;
    },
  }),
];

export function SuppliersPage() {
  const isLoading = useLoading(400);

  if (isLoading) {
    return <TablePageSkeleton />;
  }

  return (
    <div>
      <PageHeader
        title="Suppliers"
        description="Manage your supply chain and vendor relationships"
        breadcrumbs={[{ label: "Suppliers" }]}
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            Add Supplier
          </Button>
        }
      />
      <DataTable
        columns={columns}
        data={mockSuppliers}
        searchKey="name"
        searchPlaceholder="Search suppliers..."
      />
    </div>
  );
}
