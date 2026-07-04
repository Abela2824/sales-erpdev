import { Plus } from "lucide-react";
import { createColumnHelper } from "@tanstack/react-table";
import { PageHeader } from "@/components/layout/page-header";
import { DataTable } from "@/components/tables/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TablePageSkeleton } from "@/components/ui/page-skeleton";
import { useLoading } from "@/hooks/use-loading";
import { mockPurchaseOrders } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { PurchaseOrder } from "@/types";

const columnHelper = createColumnHelper<PurchaseOrder>();

const columns = [
  columnHelper.accessor("id", {
    header: "PO Number",
    cell: ({ getValue }) => (
      <span className="text-sm font-medium text-navy-900">{getValue()}</span>
    ),
  }),
  columnHelper.accessor("supplier", {
    header: "Supplier",
    cell: ({ getValue }) => <span className="text-sm text-slate-900">{getValue()}</span>,
  }),
  columnHelper.accessor("items", {
    header: "Items",
    cell: ({ getValue }) => <span className="text-sm text-slate-600">{getValue()}</span>,
  }),
  columnHelper.accessor("total", {
    header: "Total",
    cell: ({ getValue }) => (
      <span className="text-sm font-medium text-slate-900">{formatCurrency(getValue())}</span>
    ),
  }),
  columnHelper.accessor("orderDate", {
    header: "Order Date",
    cell: ({ getValue }) => <span className="text-sm text-slate-600">{formatDate(getValue())}</span>,
  }),
  columnHelper.accessor("deliveryDate", {
    header: "Delivery",
    cell: ({ getValue }) => <span className="text-sm text-slate-600">{formatDate(getValue())}</span>,
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue();
      return (
        <Badge
          variant={status === "delivered" ? "success" : status === "shipped" ? "info" : status === "approved" ? "info" : status === "pending" ? "warning" : status === "draft" ? "default" : "danger"}
          size="sm"
        >
          {status}
        </Badge>
      );
    },
  }),
];

export function PurchaseOrdersPage() {
  const isLoading = useLoading(400);

  if (isLoading) {
    return <TablePageSkeleton />;
  }

  return (
    <div>
      <PageHeader
        title="Purchase Orders"
        description="Manage procurement and supplier orders"
        breadcrumbs={[{ label: "Purchasing" }]}
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            New Purchase Order
          </Button>
        }
      />
      <DataTable
        columns={columns}
        data={mockPurchaseOrders}
        searchKey="supplier"
        searchPlaceholder="Search purchase orders..."
      />
    </div>
  );
}
