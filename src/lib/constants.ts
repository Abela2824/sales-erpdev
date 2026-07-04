import type { SidebarItem } from "@/types";

export const navigation: SidebarItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "LayoutDashboard",
    href: "/",
  },
  {
    id: "organization",
    label: "Organization",
    icon: "Building2",
    children: [
      { id: "company", label: "Company Profile", icon: "Building2", href: "/organization/company" },
      { id: "departments", label: "Departments", icon: "Layers", href: "/organization/departments" },
      { id: "branches", label: "Branches", icon: "GitBranch", href: "/organization/branches" },
    ],
  },
  {
    id: "employees",
    label: "Employees",
    icon: "Users",
    href: "/employees",
    badge: 3,
  },
  {
    id: "customers",
    label: "Customers",
    icon: "UserCheck",
    href: "/customers",
  },
  {
    id: "suppliers",
    label: "Suppliers",
    icon: "Truck",
    href: "/suppliers",
  },
  {
    id: "inventory",
    label: "Inventory",
    icon: "Package",
    children: [
      { id: "products", label: "Products", icon: "Package", href: "/inventory/products" },
      { id: "warehouses", label: "Warehouses", icon: "Warehouse", href: "/inventory/warehouses" },
      { id: "stock-movements", label: "Stock Movements", icon: "ArrowRightLeft", href: "/inventory/stock-movements" },
    ],
  },
  {
    id: "manufacturing",
    label: "Manufacturing",
    icon: "Factory",
    href: "/manufacturing",
  },
  {
    id: "purchasing",
    label: "Purchasing",
    icon: "ShoppingCart",
    href: "/purchasing",
  },
  {
    id: "sales",
    label: "Sales",
    icon: "Receipt",
    href: "/sales",
  },
  {
    id: "finance",
    label: "Finance",
    icon: "Wallet",
    children: [
      { id: "invoices", label: "Invoices", icon: "FileText", href: "/finance/invoices" },
      { id: "payments", label: "Payments", icon: "CreditCard", href: "/finance/payments" },
      { id: "budgets", label: "Budgets", icon: "Goal", href: "/finance/budgets" },
    ],
  },
  {
    id: "reports",
    label: "Reports",
    icon: "BarChart3",
    href: "/reports",
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: "LineChart",
    href: "/analytics",
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: "Bell",
    href: "/notifications",
    badge: 12,
  },
  {
    id: "activity",
    label: "Activity Logs",
    icon: "Activity",
    href: "/activity",
  },
  {
    id: "settings",
    label: "Settings",
    icon: "Settings",
    href: "/settings",
  },
];

