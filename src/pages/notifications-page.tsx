import { useState } from "react";
import { CheckCheck, Clock, AlertTriangle, Info, CheckCircle, XCircle } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { NotificationsSkeleton } from "@/components/ui/page-skeleton";
import { useLoading } from "@/hooks/use-loading";
import { mockNotifications } from "@/lib/mock-data";
import { formatDateTime, cn } from "@/lib/utils";

export function NotificationsPage() {
  const [filter, setFilter] = useState("all");
  const isLoading = useLoading(400);
  const notifications = mockNotifications;

  if (isLoading) {
    return <NotificationsSkeleton />;
  }

  const filtered = filter === "all" ? notifications : filter === "unread" ? notifications.filter(n => !n.read) : notifications;

  return (
    <div>
      <PageHeader
        title="Notifications"
        description="View and manage system notifications"
        breadcrumbs={[{ label: "Notifications" }]}
        actions={
          <Button variant="outline">
            <CheckCheck className="h-4 w-4" />
            Mark All Read
          </Button>
        }
      />

      <Tabs defaultValue="all" onValueChange={setFilter}>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unread">
            Unread
            {notifications.filter(n => !n.read).length > 0 && (
              <Badge variant="default" size="sm" className="ml-1.5">
                {notifications.filter(n => !n.read).length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-4">
          <div className="space-y-2">
            {filtered.map((notif) => (
              <div
                key={notif.id}
                className={cn(
                  "flex items-start gap-4 p-4 rounded-xl border transition-colors",
                  !notif.read ? "bg-slate-50 border-slate-200" : "bg-white border-slate-100"
                )}
              >
                <div className={cn(
                  "p-2 rounded-lg",
                  notif.type === "success" && "bg-emerald-50 text-emerald-600",
                  notif.type === "warning" && "bg-amber-50 text-amber-600",
                  notif.type === "error" && "bg-red-50 text-red-600",
                  notif.type === "info" && "bg-blue-50 text-blue-600",
                )}>
                  {notif.type === "success" && <CheckCircle className="h-5 w-5" />}
                  {notif.type === "warning" && <AlertTriangle className="h-5 w-5" />}
                  {notif.type === "error" && <XCircle className="h-5 w-5" />}
                  {notif.type === "info" && <Info className="h-5 w-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-medium text-slate-900">{notif.title}</h3>
                    {!notif.read && (
                      <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                    )}
                  </div>
                  <p className="text-sm text-slate-600 mt-0.5">{notif.message}</p>
                  <div className="flex items-center gap-1.5 mt-2 text-xs text-slate-400">
                    <Clock className="h-3 w-3" />
                    {formatDateTime(notif.timestamp)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="unread" className="mt-4">
          <div className="space-y-2">
            {filtered.map((notif) => (
              <div
                key={notif.id}
                className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-slate-50"
              >
                <div className={cn(
                  "p-2 rounded-lg",
                  notif.type === "success" && "bg-emerald-50 text-emerald-600",
                  notif.type === "warning" && "bg-amber-50 text-amber-600",
                  notif.type === "error" && "bg-red-50 text-red-600",
                  notif.type === "info" && "bg-blue-50 text-blue-600",
                )}>
                  {notif.type === "success" && <CheckCircle className="h-5 w-5" />}
                  {notif.type === "warning" && <AlertTriangle className="h-5 w-5" />}
                  {notif.type === "error" && <XCircle className="h-5 w-5" />}
                  {notif.type === "info" && <Info className="h-5 w-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-medium text-slate-900">{notif.title}</h3>
                    <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                  </div>
                  <p className="text-sm text-slate-600 mt-0.5">{notif.message}</p>
                  <div className="flex items-center gap-1.5 mt-2 text-xs text-slate-400">
                    <Clock className="h-3 w-3" />
                    {formatDateTime(notif.timestamp)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
