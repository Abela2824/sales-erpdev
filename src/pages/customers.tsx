import { Plus } from "lucide-react";
import { createColumnHelper } from "@tanstack/react-table";
import { PageHeader } from "@/components/layout/page-header";
import { DataTable } from "@/components/tables/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TablePageSkeleton } from "@/components/ui/page-skeleton";
import { useLoading } from "@/hooks/use-loading";
import { mockCustomers } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import type { Customer } from "@/types";

const columnHelper = createColumnHelper<Customer>();

const columns = [
  columnHelper.accessor("name", {
    header: "Customer",
    cell: ({ row }) => (
      <div>
        <p className="text-sm font-medium text-slate-900">{row.original.name}</p>
        <p className="text-xs text-slate-500">{row.original.company}</p>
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
  columnHelper.accessor("totalOrders", {
    header: "Orders",
    cell: ({ getValue }) => <span className="text-sm font-medium text-slate-900">{getValue()}</span>,
  }),
  columnHelper.accessor("totalSpent", {
    header: "Total Spent",
    cell: ({ getValue }) => <span className="text-sm font-medium text-slate-900">{formatCurrency(getValue())}</span>,
  }),
  columnHelper.accessor("lastOrder", {
    header: "Last Order",
    cell: ({ getValue }) => <span className="text-sm text-slate-600">{getValue()}</span>,
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue();
      return <Badge variant={status === "active" ? "success" : "default"} size="sm">{status}</Badge>;
    },
  }),
];

export function CustomersPage() {
  const isLoading = useLoading(400);

  if (isLoading) {
    return <TablePageSkeleton />;
  }

  return (
    <div>
      <PageHeader
        title="Customers"
        description="Manage your customer relationships and sales"
        breadcrumbs={[{ label: "Customers" }]}
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            Add Customer
          </Button>
        }
      />
      <DataTable
        columns={columns}
        data={mockCustomers}
        searchKey="name"
        searchPlaceholder="Search customers..."
      />
    </div>
  );
}
