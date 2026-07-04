export interface SidebarItem {
  id: string;
  label: string;
  icon: string;
  href?: string;
  badge?: number;
  children?: SidebarItem[];
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
  status: "active" | "inactive";
  phone: string;
  startDate: string;
  avatar?: string;
}

export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: "active" | "inactive";
  totalOrders: number;
  totalSpent: number;
  lastOrder: string;
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  email: string;
  phone: string;
  category: string;
  status: "active" | "inactive";
  leadTime: number;
  reliability: number;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  cost: number;
  quantity: number;
  reorderPoint: number;
  status: "available" | "low" | "out";
}

export interface InventoryItem {
  id: string;
  productName: string;
  sku: string;
  warehouse: string;
  quantity: number;
  reserved: number;
  available: number;
  reorderPoint: number;
  status: "available" | "low" | "out";
}

export interface Warehouse {
  id: string;
  name: string;
  location: string;
  capacity: number;
  utilized: number;
  manager: string;
  status: "active" | "inactive";
}

export interface PurchaseOrder {
  id: string;
  supplier: string;
  items: number;
  total: number;
  status: "draft" | "pending" | "approved" | "shipped" | "delivered" | "cancelled";
  orderDate: string;
  deliveryDate: string;
}

export interface SalesOrder {
  id: string;
  customer: string;
  items: number;
  total: number;
  status: "draft" | "pending" | "approved" | "shipped" | "delivered" | "cancelled";
  orderDate: string;
  deliveryDate: string;
}

export interface Invoice {
  id: string;
  customer: string;
  amount: number;
  dueDate: string;
  status: "paid" | "pending" | "overdue" | "cancelled";
  issueDate: string;
}

export interface ManufacturingOrder {
  id: string;
  product: string;
  quantity: number;
  status: "draft" | "in-progress" | "completed" | "cancelled";
  startDate: string;
  endDate: string;
  assignedTo: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  timestamp: string;
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  target: string;
  details: string;
  timestamp: string;
}

export interface DashboardMetrics {
  revenue: number;
  revenueChange: number;
  expenses: number;
  expensesChange: number;
  pendingOrders: number;
  pendingOrdersChange: number;
  lowStockItems: number;
  lowStockChange: number;
}

export interface RevenueData {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface SalesByCategory {
  category: string;
  value: number;
  percentage: number;
}

export interface RecentActivity {
  id: string;
  user: string;
  action: string;
  target: string;
  time: string;
}
