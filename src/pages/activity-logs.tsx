import { Clock } from "lucide-react";
import { createColumnHelper } from "@tanstack/react-table";
import { PageHeader } from "@/components/layout/page-header";
import { DataTable } from "@/components/tables/data-table";
import { Badge } from "@/components/ui/badge";
import { TablePageSkeleton } from "@/components/ui/page-skeleton";
import { useLoading } from "@/hooks/use-loading";
import { mockActivityLogs } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";
import type { ActivityLog } from "@/types";

const columnHelper = createColumnHelper<ActivityLog>();

const columns = [
  columnHelper.accessor("user", {
    header: "User",
    cell: ({ getValue }) => (
      <span className="text-sm font-medium text-slate-900">{getValue()}</span>
    ),
  }),
  columnHelper.accessor("action", {
    header: "Action",
    cell: ({ getValue }) => (
      <Badge variant="outline" size="sm">{getValue()}</Badge>
    ),
  }),
  columnHelper.accessor("target", {
    header: "Target",
    cell: ({ getValue }) => <span className="text-sm text-slate-700">{getValue()}</span>,
  }),
  columnHelper.accessor("details", {
    header: "Details",
    cell: ({ getValue }) => <span className="text-sm text-slate-500">{getValue()}</span>,
  }),
  columnHelper.accessor("timestamp", {
    header: "Timestamp",
    cell: ({ getValue }) => (
      <div className="flex items-center gap-1.5 text-sm text-slate-500">
        <Clock className="h-3.5 w-3.5" />
        {formatDateTime(getValue())}
      </div>
    ),
  }),
];

export function ActivityLogsPage() {
  const isLoading = useLoading(400);

  if (isLoading) {
    return <TablePageSkeleton />;
  }

  return (
    <div>
      <PageHeader
        title="Activity Logs"
        description="Audit trail of all system activities"
        breadcrumbs={[{ label: "Activity Logs" }]}
      />
      <DataTable
        columns={columns}
        data={mockActivityLogs}
        searchKey="user"
        searchPlaceholder="Search activities..."
      />
    </div>
  );
}
