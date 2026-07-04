import { Plus } from "lucide-react";
import { createColumnHelper } from "@tanstack/react-table";
import { PageHeader } from "@/components/layout/page-header";
import { DataTable } from "@/components/tables/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TablePageSkeleton } from "@/components/ui/page-skeleton";
import { useLoading } from "@/hooks/use-loading";
import { mockProducts } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import type { Product } from "@/types";

const columnHelper = createColumnHelper<Product>();

const columns = [
  columnHelper.accessor("name", {
    header: "Product",
    cell: ({ row }) => (
      <div>
        <p className="text-sm font-medium text-slate-900">{row.original.name}</p>
        <p className="text-xs text-slate-500">SKU: {row.original.sku}</p>
      </div>
    ),
  }),
  columnHelper.accessor("category", {
    header: "Category",
    cell: ({ getValue }) => (
      <Badge variant="outline" size="sm">{getValue()}</Badge>
    ),
  }),
  columnHelper.accessor("price", {
    header: "Price",
    cell: ({ getValue }) => (
      <span className="text-sm font-medium text-slate-900">{formatCurrency(getValue())}</span>
    ),
  }),
  columnHelper.accessor("cost", {
    header: "Cost",
    cell: ({ getValue }) => (
      <span className="text-sm text-slate-600">{formatCurrency(getValue())}</span>
    ),
  }),
  columnHelper.accessor("quantity", {
    header: "In Stock",
    cell: ({ getValue, row }) => {
      const qty = getValue();
      return (
        <span className={qty <= row.original.reorderPoint ? "text-amber-600 font-medium" : "text-slate-900 font-medium"}>
          {qty}
        </span>
      );
    },
  }),
  columnHelper.accessor("reorderPoint", {
    header: "Reorder At",
    cell: ({ getValue }) => <span className="text-sm text-slate-500">{getValue()}</span>,
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue();
      return (
        <Badge
          variant={status === "available" ? "success" : status === "low" ? "warning" : "danger"}
          size="sm"
        >
          {status}
        </Badge>
      );
    },
  }),
];

export function ProductsPage() {
  const isLoading = useLoading(400);

  if (isLoading) {
    return <TablePageSkeleton />;
  }

  return (
    <div>
      <PageHeader
        title="Products"
        description="Manage your product catalog and inventory"
        breadcrumbs={[
          { label: "Inventory", href: "/inventory" },
          { label: "Products" },
        ]}
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            Add Product
          </Button>
        }
      />
      <DataTable
        columns={columns}
        data={mockProducts}
        searchKey="name"
        searchPlaceholder="Search products..."
      />
    </div>
  );
}
