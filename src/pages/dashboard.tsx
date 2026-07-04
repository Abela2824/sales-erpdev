import {
  TrendingUp, TrendingDown, DollarSign, ShoppingCart, Package,
  AlertTriangle, ArrowUpRight, Plus,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AreaChart } from "@/components/charts/area-chart";
import { PieChart } from "@/components/charts/pie-chart";
import { DashboardSkeleton } from "@/components/ui/page-skeleton";
import { useLoading } from "@/hooks/use-loading";
import {
  mockDashboardMetrics,
  mockRevenueData,
  mockSalesByCategory,
  mockRecentActivities,
  mockPurchaseOrders,
  mockSalesOrders,
} from "@/lib/mock-data";
import { formatCurrency, cn } from "@/lib/utils";

export function DashboardPage() {
  const isLoading = useLoading(500);
  const metrics = mockDashboardMetrics;

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  const kpiCards = [
    {
      label: "Total Revenue",
      value: formatCurrency(metrics.revenue),
      change: metrics.revenueChange,
      trend: "up",
      icon: DollarSign,
      color: "text-emerald-600 bg-emerald-50",
    },
    {
      label: "Expenses",
      value: formatCurrency(metrics.expenses),
      change: metrics.expensesChange,
      trend: "up",
      icon: TrendingDown,
      color: "text-red-600 bg-red-50",
    },
    {
      label: "Pending Orders",
      value: metrics.pendingOrders,
      change: metrics.pendingOrdersChange,
      trend: "down",
      icon: ShoppingCart,
      color: "text-amber-600 bg-amber-50",
    },
    {
      label: "Low Stock Items",
      value: metrics.lowStockItems,
      change: metrics.lowStockChange,
      trend: "up",
      icon: AlertTriangle,
      color: "text-red-600 bg-red-50",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Dashboard</h1>
        <p className="text-sm text-slate-500">Welcome back, Sarah. Here's your business overview.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="space-y-1.5">
                    <p className="text-sm text-slate-500">{kpi.label}</p>
                    <p className="text-2xl font-semibold text-slate-900 tracking-tight">
                      {kpi.value}
                    </p>
                    <div className={cn(
                      "flex items-center gap-1 text-xs font-medium",
                      kpi.trend === "up" && kpi.label === "Total Revenue" ? "text-emerald-600" : 
                      kpi.trend === "up" && kpi.label !== "Total Revenue" ? "text-red-600" :
                      "text-emerald-600"
                    )}>
                      {kpi.trend === "up" ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      <span>{Math.abs(kpi.change)}%</span>
                      <span className="text-slate-400 font-normal">vs last month</span>
                    </div>
                  </div>
                  <div className={cn("p-2.5 rounded-lg", kpi.color)}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-7 gap-6">
        {/* Revenue chart */}
        <Card className="xl:col-span-4">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle>Revenue & Expenses</CardTitle>
              <CardDescription>Monthly financial overview</CardDescription>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <div className="w-2.5 h-2.5 rounded-full bg-navy-900" />
                <span>Revenue</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span>Expenses</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <AreaChart
              data={mockRevenueData}
              xKey="month"
              series={[
                { key: "revenue", color: "#0F172A", name: "Revenue" },
                { key: "expenses", color: "#94A3B8", name: "Expenses" },
              ]}
              height={280}
            />
          </CardContent>
        </Card>

        {/* Sales by category */}
        <Card className="xl:col-span-3">
          <CardHeader>
            <CardTitle>Sales by Category</CardTitle>
            <CardDescription>Distribution of sales across categories</CardDescription>
          </CardHeader>
          <CardContent>
            <PieChart
              data={mockSalesByCategory.map((item) => ({
                name: item.category,
                value: item.percentage,
                color: item.category === "Components" ? "#0F172A" :
                       item.category === "Mechanical" ? "#475569" :
                       item.category === "Electronics" ? "#94A3B8" :
                       item.category === "Raw Materials" ? "#10B981" : "#CBD5E1",
              }))}
              height={220}
              innerRadius={55}
              outerRadius={90}
            />
            <div className="mt-4 space-y-2">
              {mockSalesByCategory.map((item) => (
                <div key={item.category} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className={cn(
                      "w-2.5 h-2.5 rounded-full",
                      item.category === "Components" && "bg-navy-900",
                      item.category === "Mechanical" && "bg-slate-600",
                      item.category === "Electronics" && "bg-slate-400",
                      item.category === "Raw Materials" && "bg-emerald-500",
                      item.category === "Packaging" && "bg-slate-200",
                    )} />
                    <span className="text-slate-600">{item.category}</span>
                  </div>
                  <span className="font-medium text-slate-900">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 xl:grid-cols-7 gap-6">
        {/* Recent Activity */}
        <Card className="xl:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest actions across the system</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-xs">
              View all
            </Button>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-0">
              {mockRecentActivities.map((activity, index) => (
                <div
                  key={activity.id}
                  className={cn(
                    "flex items-start gap-3 py-3",
                    index < mockRecentActivities.length - 1 && "border-b border-slate-100"
                  )}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-700">
                      <span className="font-medium text-slate-900">{activity.user}</span>{" "}
                      {activity.action}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{activity.target}</p>
                  </div>
                  <span className="text-xs text-slate-400 flex-shrink-0">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions + Pending Items */}
        <div className="xl:col-span-4 space-y-6">
          {/* Pending Orders */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle>Pending Orders</CardTitle>
                <CardDescription>Orders requiring attention</CardDescription>
              </div>
              <Badge variant="warning">{mockPurchaseOrders.filter(o => o.status === "pending").length + mockSalesOrders.filter(o => o.status === "pending").length} pending</Badge>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2">
                {[...mockPurchaseOrders, ...mockSalesOrders]
                  .filter((o) => o.status === "pending")
                  .slice(0, 4)
                  .map((order) => (
                    <div key={order.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
                          <span className="text-xs font-bold text-amber-600">
                            {"customer" in order ? "S" : "P"}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">{order.id}</p>
                          <p className="text-xs text-slate-500">
                            {"customer" in order ? (order as { customer: string }).customer : (order as { supplier: string }).supplier}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-slate-900">
                          {formatCurrency(order.total)}
                        </p>
                        <Badge variant="warning" size="sm">{order.status}</Badge>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "New Order", icon: Plus, color: "bg-navy-900 text-white" },
              { label: "Add Product", icon: Package, color: "bg-emerald-600 text-white" },
              { label: "Create Invoice", icon: DollarSign, color: "bg-slate-700 text-white" },
              { label: "View Reports", icon: ArrowUpRight, color: "bg-slate-100 text-slate-700" },
            ].map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]",
                    action.color
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-xs font-medium">{action.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
