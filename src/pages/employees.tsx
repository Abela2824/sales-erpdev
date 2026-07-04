import { Plus } from "lucide-react";
import { createColumnHelper } from "@tanstack/react-table";
import { PageHeader } from "@/components/layout/page-header";
import { DataTable } from "@/components/tables/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { TablePageSkeleton } from "@/components/ui/page-skeleton";
import { useLoading } from "@/hooks/use-loading";
import { mockEmployees } from "@/lib/mock-data";
import { getInitials, getStatusColor } from "@/lib/utils";
import type { Employee } from "@/types";

const columnHelper = createColumnHelper<Employee>();

const columns = [
  columnHelper.accessor("name", {
    header: "Employee",
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <Avatar className="h-8 w-8">
          <AvatarFallback className="text-xs bg-navy-900 text-white">
            {getInitials(row.original.name)}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium text-slate-900">{row.original.name}</p>
          <p className="text-xs text-slate-500">{row.original.email}</p>
        </div>
      </div>
    ),
  }),
  columnHelper.accessor("department", {
    header: "Department",
    cell: ({ getValue }) => (
      <span className="text-sm text-slate-600">{getValue()}</span>
    ),
  }),
  columnHelper.accessor("role", {
    header: "Role",
    cell: ({ getValue }) => (
      <span className="text-sm text-slate-600">{getValue()}</span>
    ),
  }),
  columnHelper.accessor("phone", {
    header: "Phone",
    cell: ({ getValue }) => (
      <span className="text-sm text-slate-500">{getValue()}</span>
    ),
  }),
  columnHelper.accessor("startDate", {
    header: "Start Date",
    cell: ({ getValue }) => (
      <span className="text-sm text-slate-600">{getValue()}</span>
    ),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue();
      return (
        <span className={getStatusColor(status)}>
          <Badge variant={status === "active" ? "success" : "default"} size="sm">
            {status}
          </Badge>
        </span>
      );
    },
  }),
];

export function EmployeesPage() {
  const isLoading = useLoading(400);

  if (isLoading) {
    return <TablePageSkeleton />;
  }

  return (
    <div>
      <PageHeader
        title="Employees"
        description="Manage your workforce and departments"
        breadcrumbs={[{ label: "Employees" }]}
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            Add Employee
          </Button>
        }
      />
      <DataTable
        columns={columns}
        data={mockEmployees}
        searchKey="name"
        searchPlaceholder="Search employees..."
      />
    </div>
  );
}
