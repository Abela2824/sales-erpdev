import type {
  Employee, Customer, Supplier, Product,
  Warehouse, PurchaseOrder, SalesOrder, Invoice,
  ManufacturingOrder, Notification, ActivityLog,
  DashboardMetrics, RevenueData, SalesByCategory, RecentActivity,
} from "@/types";

export const mockEmployees: Employee[] = [
  { id: "EMP-001", name: "Sarah Chen", email: "sarah.chen@sumerp.com", department: "Engineering", role: "Senior Engineer", status: "active", phone: "+1 (555) 123-4567", startDate: "2022-03-15" },
  { id: "EMP-002", name: "Marcus Johnson", email: "marcus.j@sumerp.com", department: "Sales", role: "Sales Manager", status: "active", phone: "+1 (555) 234-5678", startDate: "2021-06-01" },
  { id: "EMP-003", name: "Emily Rodriguez", email: "emily.r@sumerp.com", department: "Finance", role: "Financial Analyst", status: "active", phone: "+1 (555) 345-6789", startDate: "2023-01-10" },
  { id: "EMP-004", name: "David Kim", email: "david.kim@sumerp.com", department: "Operations", role: "Operations Lead", status: "active", phone: "+1 (555) 456-7890", startDate: "2020-09-22" },
  { id: "EMP-005", name: "Lisa Thompson", email: "lisa.t@sumerp.com", department: "HR", role: "HR Director", status: "active", phone: "+1 (555) 567-8901", startDate: "2019-11-05" },
  { id: "EMP-006", name: "James Wilson", email: "james.w@sumerp.com", department: "Engineering", role: "Frontend Developer", status: "active", phone: "+1 (555) 678-9012", startDate: "2023-04-18" },
  { id: "EMP-007", name: "Amanda Foster", email: "amanda.f@sumerp.com", department: "Marketing", role: "Marketing Lead", status: "inactive", phone: "+1 (555) 789-0123", startDate: "2022-07-30" },
  { id: "EMP-008", name: "Robert Patel", email: "robert.p@sumerp.com", department: "Sales", role: "Sales Rep", status: "active", phone: "+1 (555) 890-1234", startDate: "2023-08-12" },
  { id: "EMP-009", name: "Jennifer Lee", email: "jennifer.l@sumerp.com", department: "Finance", role: "Accountant", status: "active", phone: "+1 (555) 901-2345", startDate: "2022-02-28" },
  { id: "EMP-010", name: "Michael Torres", email: "michael.t@sumerp.com", department: "Engineering", role: "Backend Developer", status: "active", phone: "+1 (555) 012-3456", startDate: "2023-05-14" },
  { id: "EMP-011", name: "Rachel Green", email: "rachel.g@sumerp.com", department: "Customer Support", role: "Support Lead", status: "active", phone: "+1 (555) 111-2222", startDate: "2021-12-01" },
  { id: "EMP-012", name: "Thomas Brown", email: "thomas.b@sumerp.com", department: "Operations", role: "Logistics Coordinator", status: "inactive", phone: "+1 (555) 333-4444", startDate: "2022-10-15" },
];

export const mockCustomers: Customer[] = [
  { id: "CUST-001", name: "Acme Corporation", company: "Acme Corp", email: "orders@acme.com", phone: "+1 (555) 111-0001", status: "active", totalOrders: 45, totalSpent: 284500, lastOrder: "2025-06-28" },
  { id: "CUST-002", name: "GlobalTech Industries", company: "GlobalTech", email: "purchasing@globaltech.io", phone: "+1 (555) 111-0002", status: "active", totalOrders: 32, totalSpent: 192300, lastOrder: "2025-06-25" },
  { id: "CUST-003", name: "Pacific Manufacturing", company: "Pacific Mfg", email: "info@pacificmfg.com", phone: "+1 (555) 111-0003", status: "active", totalOrders: 28, totalSpent: 156700, lastOrder: "2025-06-20" },
  { id: "CUST-004", name: "Summit Distribution", company: "Summit Dist", email: "sales@summitdist.com", phone: "+1 (555) 111-0004", status: "inactive", totalOrders: 12, totalSpent: 45200, lastOrder: "2025-03-15" },
  { id: "CUST-005", name: "Harbor Supply Co", company: "Harbor Supply", email: "orders@harborsupply.com", phone: "+1 (555) 111-0005", status: "active", totalOrders: 67, totalSpent: 423100, lastOrder: "2025-06-30" },
  { id: "CUST-006", name: "Valley Electronics", company: "Valley Elec", email: "procurement@valleyelec.com", phone: "+1 (555) 111-0006", status: "active", totalOrders: 19, totalSpent: 89700, lastOrder: "2025-06-22" },
  { id: "CUST-007", name: "Northern Logistics", company: "NorthLog", email: "dispatch@northlog.com", phone: "+1 (555) 111-0007", status: "active", totalOrders: 51, totalSpent: 315400, lastOrder: "2025-06-29" },
  { id: "CUST-008", name: "Premier Parts Inc", company: "Premier Parts", email: "sales@premierparts.com", phone: "+1 (555) 111-0008", status: "inactive", totalOrders: 8, totalSpent: 23100, lastOrder: "2025-01-10" },
];

export const mockSuppliers: Supplier[] = [
  { id: "SUPP-001", name: "Steel Dynamics Ltd", contact: "John Miller", email: "john@steeldynamics.com", phone: "+1 (555) 222-0001", category: "Raw Materials", status: "active", leadTime: 14, reliability: 96 },
  { id: "SUPP-002", name: "Precision Components Co", contact: "Amy Chen", email: "amy@precisioncomp.com", phone: "+1 (555) 222-0002", category: "Components", status: "active", leadTime: 21, reliability: 92 },
  { id: "SUPP-003", name: "TechSupply Global", contact: "Robert Wilson", email: "robert@techsupply.com", phone: "+1 (555) 222-0003", category: "Electronics", status: "active", leadTime: 10, reliability: 88 },
  { id: "SUPP-004", name: "PackPro Solutions", contact: "Maria Garcia", email: "maria@packpro.com", phone: "+1 (555) 222-0004", category: "Packaging", status: "active", leadTime: 7, reliability: 94 },
  { id: "SUPP-005", name: "ChemCorp Industries", contact: "David Park", email: "david@chemcorp.com", phone: "+1 (555) 222-0005", category: "Chemicals", status: "inactive", leadTime: 30, reliability: 76 },
  { id: "SUPP-006", name: "Motion Parts Inc", contact: "Lisa Anderson", email: "lisa@motionparts.com", phone: "+1 (555) 222-0006", category: "Mechanical", status: "active", leadTime: 14, reliability: 91 },
];

export const mockProducts: Product[] = [
  { id: "PRD-001", name: "Industrial Bearing A-200", sku: "BA-200", category: "Components", price: 89.99, cost: 54.50, quantity: 1250, reorderPoint: 200, status: "available" },
  { id: "PRD-002", name: "Hydraulic Pump HP-400", sku: "HP-400", category: "Mechanical", price: 349.99, cost: 210.00, quantity: 340, reorderPoint: 50, status: "available" },
  { id: "PRD-003", name: "Steel Rod 12mm x 6m", sku: "SR-12-6", category: "Raw Materials", price: 45.50, cost: 28.00, quantity: 45, reorderPoint: 100, status: "low" },
  { id: "PRD-004", name: "Control Module CM-X1", sku: "CM-X1", category: "Electronics", price: 299.99, cost: 175.00, quantity: 0, reorderPoint: 30, status: "out" },
  { id: "PRD-005", name: "Aluminum Sheet 4x8", sku: "AL-48", category: "Raw Materials", price: 120.00, cost: 78.00, quantity: 890, reorderPoint: 100, status: "available" },
  { id: "PRD-006", name: "Precision Gear Set", sku: "PG-100", category: "Components", price: 199.99, cost: 125.00, quantity: 210, reorderPoint: 40, status: "available" },
  { id: "PRD-007", name: "Sensor Array SA-500", sku: "SA-500", category: "Electronics", price: 159.99, cost: 92.00, quantity: 75, reorderPoint: 25, status: "available" },
  { id: "PRD-008", name: "Rubber Seal Kit Type-B", sku: "RSK-B", category: "Components", price: 24.99, cost: 12.50, quantity: 3200, reorderPoint: 500, status: "available" },
  { id: "PRD-009", name: "Conveyor Belt 24in", sku: "CB-24", category: "Mechanical", price: 599.99, cost: 380.00, quantity: 15, reorderPoint: 10, status: "available" },
  { id: "PRD-010", name: "Copper Wire Spool 500ft", sku: "CW-500", category: "Raw Materials", price: 189.99, cost: 110.00, quantity: 60, reorderPoint: 50, status: "available" },
];

export const mockWarehouses: Warehouse[] = [
  { id: "WH-001", name: "Main Warehouse", location: "Detroit, MI", capacity: 50000, utilized: 68, manager: "David Kim", status: "active" },
  { id: "WH-002", name: "West Coast Distribution", location: "Los Angeles, CA", capacity: 35000, utilized: 52, manager: "Lisa Thompson", status: "active" },
  { id: "WH-003", name: "East Coast Hub", location: "Newark, NJ", capacity: 40000, utilized: 74, manager: "Thomas Brown", status: "active" },
  { id: "WH-004", name: "Chicago Facility", location: "Chicago, IL", capacity: 25000, utilized: 45, manager: "Robert Patel", status: "active" },
  { id: "WH-005", name: "South Regional", location: "Houston, TX", capacity: 30000, utilized: 0, manager: "Amanda Foster", status: "inactive" },
];

export const mockPurchaseOrders: PurchaseOrder[] = [
  { id: "PO-2025-001", supplier: "Steel Dynamics Ltd", items: 4, total: 45600, status: "delivered", orderDate: "2025-06-01", deliveryDate: "2025-06-15" },
  { id: "PO-2025-002", supplier: "Precision Components Co", items: 8, total: 89200, status: "shipped", orderDate: "2025-06-10", deliveryDate: "2025-07-01" },
  { id: "PO-2025-003", supplier: "TechSupply Global", items: 3, total: 23400, status: "approved", orderDate: "2025-06-18", deliveryDate: "2025-06-28" },
  { id: "PO-2025-004", supplier: "PackPro Solutions", items: 2, total: 8900, status: "pending", orderDate: "2025-06-25", deliveryDate: "2025-07-05" },
  { id: "PO-2025-005", supplier: "Motion Parts Inc", items: 6, total: 67800, status: "draft", orderDate: "2025-06-28", deliveryDate: "2025-07-15" },
  { id: "PO-2025-006", supplier: "Steel Dynamics Ltd", items: 5, total: 52300, status: "pending", orderDate: "2025-06-30", deliveryDate: "2025-07-14" },
];

export const mockSalesOrders: SalesOrder[] = [
  { id: "SO-2025-001", customer: "Harbor Supply Co", items: 6, total: 124500, status: "delivered", orderDate: "2025-06-05", deliveryDate: "2025-06-12" },
  { id: "SO-2025-002", customer: "Acme Corporation", items: 3, total: 56700, status: "shipped", orderDate: "2025-06-15", deliveryDate: "2025-06-22" },
  { id: "SO-2025-003", customer: "GlobalTech Industries", items: 8, total: 142300, status: "approved", orderDate: "2025-06-20", deliveryDate: "2025-06-30" },
  { id: "SO-2025-004", customer: "Northern Logistics", items: 4, total: 78900, status: "pending", orderDate: "2025-06-25", deliveryDate: "2025-07-05" },
  { id: "SO-2025-005", customer: "Pacific Manufacturing", items: 2, total: 23400, status: "draft", orderDate: "2025-06-28", deliveryDate: "2025-07-10" },
  { id: "SO-2025-006", customer: "Valley Electronics", items: 5, total: 98700, status: "pending", orderDate: "2025-06-30", deliveryDate: "2025-07-08" },
];

export const mockInvoices: Invoice[] = [
  { id: "INV-2025-001", customer: "Harbor Supply Co", amount: 124500, dueDate: "2025-07-12", status: "paid", issueDate: "2025-06-12" },
  { id: "INV-2025-002", customer: "Acme Corporation", amount: 56700, dueDate: "2025-07-22", status: "pending", issueDate: "2025-06-22" },
  { id: "INV-2025-003", customer: "GlobalTech Industries", amount: 142300, dueDate: "2025-07-30", status: "pending", issueDate: "2025-06-30" },
  { id: "INV-2025-004", customer: "Northern Logistics", amount: 78900, dueDate: "2025-07-05", status: "overdue", issueDate: "2025-06-05" },
  { id: "INV-2025-005", customer: "Premier Parts Inc", amount: 23100, dueDate: "2025-02-10", status: "overdue", issueDate: "2025-01-10" },
  { id: "INV-2025-006", customer: "Acme Corporation", amount: 34500, dueDate: "2025-08-01", status: "pending", issueDate: "2025-07-01" },
  { id: "INV-2025-007", customer: "Summit Distribution", amount: 45200, dueDate: "2025-04-15", status: "cancelled", issueDate: "2025-03-15" },
  { id: "INV-2025-008", customer: "Pacific Manufacturing", amount: 98700, dueDate: "2025-07-15", status: "paid", issueDate: "2025-06-15" },
];

export const mockManufacturingOrders: ManufacturingOrder[] = [
  { id: "MO-2025-001", product: "Industrial Bearing A-200", quantity: 500, status: "in-progress", startDate: "2025-06-20", endDate: "2025-07-05", assignedTo: "Sarah Chen" },
  { id: "MO-2025-002", product: "Hydraulic Pump HP-400", quantity: 100, status: "completed", startDate: "2025-06-01", endDate: "2025-06-15", assignedTo: "Michael Torres" },
  { id: "MO-2025-003", product: "Precision Gear Set", quantity: 200, status: "in-progress", startDate: "2025-06-25", endDate: "2025-07-10", assignedTo: "Sarah Chen" },
  { id: "MO-2025-004", product: "Sensor Array SA-500", quantity: 300, status: "draft", startDate: "2025-07-01", endDate: "2025-07-20", assignedTo: "James Wilson" },
  { id: "MO-2025-005", product: "Control Module CM-X1", quantity: 50, status: "cancelled", startDate: "2025-06-15", endDate: "2025-06-25", assignedTo: "Michael Torres" },
];

export const mockNotifications: Notification[] = [
  { id: "N-001", title: "Low Stock Alert", message: "Steel Rod 12mm x 6m is below reorder point (45 units remaining)", type: "warning", read: false, timestamp: "2025-07-04T08:30:00" },
  { id: "N-002", title: "Purchase Order Approved", message: "PO-2025-003 has been approved by the finance team", type: "success", read: false, timestamp: "2025-07-04T07:45:00" },
  { id: "N-003", title: "Invoice Overdue", message: "INV-2025-004 from Northern Logistics is 5 days overdue", type: "error", read: false, timestamp: "2025-07-04T06:00:00" },
  { id: "N-004", title: "Manufacturing Complete", message: "MO-2025-002 (Hydraulic Pump HP-400) has been completed", type: "info", read: false, timestamp: "2025-07-03T16:30:00" },
  { id: "N-005", title: "New Customer Registered", message: "Valley Electronics has been registered as a new customer", type: "info", read: true, timestamp: "2025-07-03T14:20:00" },
  { id: "N-006", title: "Payment Received", message: "Payment of $124,500 received from Harbor Supply Co", type: "success", read: true, timestamp: "2025-07-03T11:15:00" },
  { id: "N-007", title: "System Update", message: "System maintenance scheduled for July 5th at 2:00 AM", type: "info", read: true, timestamp: "2025-07-02T09:00:00" },
  { id: "N-008", title: "Supplier Performance", message: "Steel Dynamics Ltd has achieved 98% on-time delivery this month", type: "info", read: true, timestamp: "2025-07-01T10:30:00" },
];

export const mockActivityLogs: ActivityLog[] = [
  { id: "A-001", user: "Sarah Chen", action: "Created", target: "Manufacturing Order MO-2025-003", details: "200x Precision Gear Set", timestamp: "2025-07-04T09:15:00" },
  { id: "A-002", user: "Marcus Johnson", action: "Approved", target: "Sales Order SO-2025-003", details: "$142,300 - GlobalTech Industries", timestamp: "2025-07-04T08:45:00" },
  { id: "A-003", user: "System", action: "Alert", target: "Low Stock: Steel Rod 12mm x 6m", details: "Only 45 units remaining", timestamp: "2025-07-04T08:30:00" },
  { id: "A-004", user: "Emily Rodriguez", action: "Approved", target: "Purchase Order PO-2025-003", details: "$23,400 - TechSupply Global", timestamp: "2025-07-04T07:45:00" },
  { id: "A-005", user: "David Kim", action: "Updated", target: "Warehouse WH-003 Inventory", details: "Received 500 units of Industrial Bearing", timestamp: "2025-07-03T16:45:00" },
  { id: "A-006", user: "Michael Torres", action: "Completed", target: "Manufacturing Order MO-2025-002", details: "100x Hydraulic Pump HP-400", timestamp: "2025-07-03T16:30:00" },
  { id: "A-007", user: "System", action: "Created", target: "Invoice INV-2025-006", details: "$34,500 - Acme Corporation", timestamp: "2025-07-03T15:00:00" },
  { id: "A-008", user: "Rachel Green", action: "Registered", target: "Customer Valley Electronics", details: "New account created", timestamp: "2025-07-03T14:20:00" },
  { id: "A-009", user: "System", action: "Payment", target: "Invoice INV-2025-001", details: "$124,500 received from Harbor Supply Co", timestamp: "2025-07-03T11:15:00" },
  { id: "A-010", user: "Robert Patel", action: "Created", target: "Sales Order SO-2025-005", details: "$23,400 - Pacific Manufacturing", timestamp: "2025-07-03T10:30:00" },
  { id: "A-011", user: "Jennifer Lee", action: "Reconciled", target: "Monthly Accounts", details: "June 2025 reconciliation completed", timestamp: "2025-07-02T17:00:00" },
  { id: "A-012", user: "Sarah Chen", action: "Updated", target: "Bill of Materials BOM-004", details: "Updated components for Sensor Array", timestamp: "2025-07-02T15:30:00" },
];

export const mockDashboardMetrics: DashboardMetrics = {
  revenue: 845000,
  revenueChange: 12.5,
  expenses: 521000,
  expensesChange: 8.3,
  pendingOrders: 23,
  pendingOrdersChange: -5.2,
  lowStockItems: 4,
  lowStockChange: 33.3,
};

export const mockRevenueData: RevenueData[] = [
  { month: "Jan", revenue: 620000, expenses: 410000, profit: 210000 },
  { month: "Feb", revenue: 680000, expenses: 430000, profit: 250000 },
  { month: "Mar", revenue: 710000, expenses: 445000, profit: 265000 },
  { month: "Apr", revenue: 745000, expenses: 460000, profit: 285000 },
  { month: "May", revenue: 790000, expenses: 485000, profit: 305000 },
  { month: "Jun", revenue: 845000, expenses: 521000, profit: 324000 },
];

export const mockSalesByCategory: SalesByCategory[] = [
  { category: "Components", value: 35, percentage: 35 },
  { category: "Mechanical", value: 25, percentage: 25 },
  { category: "Electronics", value: 20, percentage: 20 },
  { category: "Raw Materials", value: 15, percentage: 15 },
  { category: "Packaging", value: 5, percentage: 5 },
];

export const mockRecentActivities: RecentActivity[] = [
  { id: "1", user: "Sarah Chen", action: "Created Manufacturing Order", target: "MO-2025-003", time: "2 minutes ago" },
  { id: "2", user: "Marcus Johnson", action: "Approved Sales Order", target: "SO-2025-003", time: "15 minutes ago" },
  { id: "3", user: "System", action: "Low Stock Alert", target: "Steel Rod 12mm", time: "30 minutes ago" },
  { id: "4", user: "Emily Rodriguez", action: "Approved Purchase Order", target: "PO-2025-003", time: "1 hour ago" },
  { id: "5", user: "Michael Torres", action: "Completed Manufacturing", target: "MO-2025-002", time: "3 hours ago" },
  { id: "6", user: "System", action: "Payment Received", target: "Harbor Supply Co", time: "4 hours ago" },
];
