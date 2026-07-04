import { Plus } from "lucide-react";
import { createColumnHelper } from "@tanstack/react-table";
import { PageHeader } from "@/components/layout/page-header";
import { DataTable } from "@/components/tables/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TablePageSkeleton } from "@/components/ui/page-skeleton";
import { useLoading } from "@/hooks/use-loading";
import { mockManufacturingOrders } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import type { ManufacturingOrder } from "@/types";

const columnHelper = createColumnHelper<ManufacturingOrder>();

const columns = [
  columnHelper.accessor("id", {
    header: "Order ID",
    cell: ({ getValue }) => (
      <span className="text-sm font-medium text-navy-900">{getValue()}</span>
    ),
  }),
  columnHelper.accessor("product", {
    header: "Product",
    cell: ({ getValue }) => <span className="text-sm text-slate-900">{getValue()}</span>,
  }),
  columnHelper.accessor("quantity", {
    header: "Quantity",
    cell: ({ getValue }) => <span className="text-sm font-medium text-slate-900">{getValue()}</span>,
  }),
  columnHelper.accessor("assignedTo", {
    header: "Assigned To",
    cell: ({ getValue }) => <span className="text-sm text-slate-600">{getValue()}</span>,
  }),
  columnHelper.accessor("startDate", {
    header: "Start Date",
    cell: ({ getValue }) => <span className="text-sm text-slate-600">{formatDate(getValue())}</span>,
  }),
  columnHelper.accessor("endDate", {
    header: "End Date",
    cell: ({ getValue }) => <span className="text-sm text-slate-600">{formatDate(getValue())}</span>,
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue();
      return (
        <Badge
          variant={status === "completed" ? "success" : status === "in-progress" ? "info" : status === "draft" ? "default" : "danger"}
          size="sm"
        >
          {status}
        </Badge>
      );
    },
  }),
];

export function ManufacturingPage() {
  const isLoading = useLoading(400);

  if (isLoading) {
    return <TablePageSkeleton />;
  }

  return (
    <div>
      <PageHeader
        title="Manufacturing"
        description="Manage production orders and work orders"
        breadcrumbs={[{ label: "Manufacturing" }]}
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            New Order
          </Button>
        }
      />
      <DataTable
        columns={columns}
        data={mockManufacturingOrders}
        searchKey="product"
        searchPlaceholder="Search orders..."
      />
    </div>
  );
}
