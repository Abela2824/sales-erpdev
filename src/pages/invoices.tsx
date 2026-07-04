import { Plus } from "lucide-react";
import { createColumnHelper } from "@tanstack/react-table";
import { PageHeader } from "@/components/layout/page-header";
import { DataTable } from "@/components/tables/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TablePageSkeleton } from "@/components/ui/page-skeleton";
import { useLoading } from "@/hooks/use-loading";
import { mockInvoices } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Invoice } from "@/types";

const columnHelper = createColumnHelper<Invoice>();

const columns = [
  columnHelper.accessor("id", {
    header: "Invoice",
    cell: ({ getValue }) => (
      <span className="text-sm font-medium text-navy-900">{getValue()}</span>
    ),
  }),
  columnHelper.accessor("customer", {
    header: "Customer",
    cell: ({ getValue }) => <span className="text-sm text-slate-900">{getValue()}</span>,
  }),
  columnHelper.accessor("amount", {
    header: "Amount",
    cell: ({ getValue }) => (
      <span className="text-sm font-medium text-slate-900">{formatCurrency(getValue())}</span>
    ),
  }),
  columnHelper.accessor("issueDate", {
    header: "Issue Date",
    cell: ({ getValue }) => <span className="text-sm text-slate-600">{formatDate(getValue())}</span>,
  }),
  columnHelper.accessor("dueDate", {
    header: "Due Date",
    cell: ({ getValue }) => <span className="text-sm text-slate-600">{formatDate(getValue())}</span>,
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue();
      return (
        <Badge
          variant={status === "paid" ? "success" : status === "pending" ? "warning" : status === "overdue" ? "danger" : "default"}
          size="sm"
        >
          {status}
        </Badge>
      );
    },
  }),
];

export function InvoicesPage() {
  const isLoading = useLoading(400);

  if (isLoading) {
    return <TablePageSkeleton />;
  }

  return (
    <div>
      <PageHeader
        title="Invoices"
        description="Manage billing and payment collection"
        breadcrumbs={[
          { label: "Finance", href: "/finance" },
          { label: "Invoices" },
        ]}
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            Create Invoice
          </Button>
        }
      />
      <DataTable
        columns={columns}
        data={mockInvoices}
        searchKey="customer"
        searchPlaceholder="Search invoices..."
      />
    </div>
  );
}
