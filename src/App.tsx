import { useState, useEffect, useCallback } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { DashboardPage } from "@/pages/dashboard";
import { EmployeesPage } from "@/pages/employees";
import { CustomersPage } from "@/pages/customers";
import { SuppliersPage } from "@/pages/suppliers";
import { ProductsPage } from "@/pages/products";
import { WarehousesPage } from "@/pages/warehouses";
import { ManufacturingPage } from "@/pages/manufacturing";
import { PurchaseOrdersPage } from "@/pages/purchase-orders";
import { SalesOrdersPage } from "@/pages/sales-orders";
import { InvoicesPage } from "@/pages/invoices";
import { ReportsPage } from "@/pages/reports";
import { SettingsPage } from "@/pages/settings";
import { ProfilePage } from "@/pages/profile";
import { NotificationsPage } from "@/pages/notifications-page";
import { ActivityLogsPage } from "@/pages/activity-logs";

type PageKey =
  | "/"
  | "/employees"
  | "/customers"
  | "/suppliers"
  | "/inventory/products"
  | "/inventory/warehouses"
  | "/manufacturing"
  | "/purchasing"
  | "/sales"
  | "/finance/invoices"
  | "/reports"
  | "/settings"
  | "/profile"
  | "/notifications"
  | "/activity"
  | string;

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>("/");

  useEffect(() => {
    const handleNav = (e: CustomEvent) => {
      setCurrentPage(e.detail);
    };
    window.addEventListener("navigate", handleNav as EventListener);
    return () => window.removeEventListener("navigate", handleNav as EventListener);
  }, []);

  const renderPage = useCallback(() => {
    switch (currentPage) {
      case "/":
        return <DashboardPage />;
      case "/employees":
        return <EmployeesPage />;
      case "/customers":
        return <CustomersPage />;
      case "/suppliers":
        return <SuppliersPage />;
      case "/inventory/products":
        return <ProductsPage />;
      case "/inventory/warehouses":
        return <WarehousesPage />;
      case "/manufacturing":
        return <ManufacturingPage />;
      case "/purchasing":
        return <PurchaseOrdersPage />;
      case "/sales":
        return <SalesOrdersPage />;
      case "/finance/invoices":
        return <InvoicesPage />;
      case "/reports":
        return <ReportsPage />;
      case "/settings":
        return <SettingsPage />;
      case "/profile":
        return <ProfilePage />;
      case "/notifications":
        return <NotificationsPage />;
      case "/activity":
        return <ActivityLogsPage />;
      default:
        return <DashboardPage />;
    }
  }, [currentPage]);

  return (
    <AppShell>
      {renderPage()}
    </AppShell>
  );
}
