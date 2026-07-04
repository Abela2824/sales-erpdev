import { useState } from "react";
import { Download, BarChart3, LineChart, PieChart, FileText } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { TablePageSkeleton } from "@/components/ui/page-skeleton";
import { useLoading } from "@/hooks/use-loading";

const reports = [
  { name: "Financial Summary", icon: BarChart3, description: "Monthly P&L and balance sheet overview", type: "Financial" },
  { name: "Sales Analysis", icon: LineChart, description: "Revenue trends and sales performance metrics", type: "Sales" },
  { name: "Inventory Report", icon: PieChart, description: "Stock levels, turnover, and valuation", type: "Inventory" },
  { name: "Purchase Analysis", icon: FileText, description: "Supplier performance and procurement costs", type: "Purchasing" },
  { name: "Employee Summary", icon: FileText, description: "Workforce metrics and department stats", type: "HR" },
  { name: "Manufacturing Overview", icon: BarChart3, description: "Production efficiency and output metrics", type: "Operations" },
];

export function ReportsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const isLoading = useLoading(400);

  if (isLoading) {
    return <TablePageSkeleton />;
  }

  const filteredReports = activeTab === "all" ? reports : reports.filter(r => r.type.toLowerCase() === activeTab);

  return (
    <div>
      <PageHeader
        title="Reports"
        description="Generate and view business reports"
        breadcrumbs={[{ label: "Reports" }]}
        actions={
          <Button variant="outline">
            <Download className="h-4 w-4" />
            Export All
          </Button>
        }
      />

      <Tabs defaultValue="all" className="space-y-6" onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All Reports</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="sales">Sales</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="purchasing">Purchasing</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredReports.map((report) => {
              const Icon = report.icon;
              return (
                <Card key={report.name} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 rounded-lg bg-slate-100 text-slate-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-slate-900">{report.name}</h3>
                        <p className="text-xs text-slate-500 mt-1">{report.description}</p>
                        <Badge variant="outline" size="sm" className="mt-2">{report.type}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="financial" className="mt-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredReports.map((report) => {
              const Icon = report.icon;
              return (
                <Card key={report.name} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 rounded-lg bg-slate-100 text-slate-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-slate-900">{report.name}</h3>
                        <p className="text-xs text-slate-500 mt-1">{report.description}</p>
                        <Badge variant="outline" size="sm" className="mt-2">{report.type}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="sales" className="mt-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredReports.map((report) => {
              const Icon = report.icon;
              return (
                <Card key={report.name} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 rounded-lg bg-slate-100 text-slate-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-slate-900">{report.name}</h3>
                        <p className="text-xs text-slate-500 mt-1">{report.description}</p>
                        <Badge variant="outline" size="sm" className="mt-2">{report.type}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="inventory" className="mt-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredReports.map((report) => {
              const Icon = report.icon;
              return (
                <Card key={report.name} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 rounded-lg bg-slate-100 text-slate-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-slate-900">{report.name}</h3>
                        <p className="text-xs text-slate-500 mt-1">{report.description}</p>
                        <Badge variant="outline" size="sm" className="mt-2">{report.type}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="purchasing" className="mt-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredReports.map((report) => {
              const Icon = report.icon;
              return (
                <Card key={report.name} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 rounded-lg bg-slate-100 text-slate-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-slate-900">{report.name}</h3>
                        <p className="text-xs text-slate-500 mt-1">{report.description}</p>
                        <Badge variant="outline" size="sm" className="mt-2">{report.type}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
