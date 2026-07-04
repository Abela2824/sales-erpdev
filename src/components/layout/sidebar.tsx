import { useState } from "react";
import {
  LayoutDashboard, Building2, Users, UserCheck, Truck, Package,
  Factory, ShoppingCart, Receipt, Wallet, BarChart3, LineChart,
  Bell, Activity, Settings, ChevronDown, ChevronLeft, ChevronRight,
  Layers, GitBranch, Warehouse, ArrowRightLeft, FileText, CreditCard,
  Goal, X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { navigation } from "@/lib/constants";
import type { SidebarItem as SidebarItemType } from "@/types";
import { ScrollArea } from "@/components/ui/scroll-area";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard, Building2, Users, UserCheck, Truck, Package,
  Factory, ShoppingCart, Receipt, Wallet, BarChart3, LineChart,
  Bell, Activity, Settings, ChevronDown, Layers, GitBranch,
  Warehouse, ArrowRightLeft, FileText, CreditCard, Goal,
};

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
  activeItem: string;
  onNavigate: (href: string) => void;
}

export function Sidebar({
  isOpen, isCollapsed, onClose, onToggleCollapse,
  activeItem, onNavigate,
}: SidebarProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    new Set(["inventory", "finance"])
  );

  const toggleExpand = (id: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const isActive = (item: SidebarItemType) => {
    if (item.href === activeItem) return true;
    if (item.children?.some((c) => c.href === activeItem)) return true;
    return false;
  };

  const renderNavItem = (item: SidebarItemType, depth = 0) => {
    const Icon = iconMap[item.icon] || Package;
    const hasChildren = item.children && item.children.length > 0;
    const expanded = expandedItems.has(item.id);
    const active = isActive(item);

    if (isCollapsed && !hasChildren) {
      return (
        <button
          key={item.id}
          onClick={() => item.href && onNavigate(item.href)}
          className={cn(
            "flex items-center justify-center w-full h-10 rounded-lg transition-colors relative group",
            active
              ? "bg-navy-800 text-white"
              : "text-slate-400 hover:text-white hover:bg-navy-800/50"
          )}
          title={item.label}
        >
          <Icon className="h-5 w-5 flex-shrink-0" />
          {item.badge && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-medium text-white">
              {item.badge}
            </span>
          )}
          <div className="absolute left-full ml-2 px-2 py-1 bg-navy-900 text-white text-xs rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-lg">
            {item.label}
          </div>
        </button>
      );
    }

    if (isCollapsed && hasChildren) {
      return (
        <div key={item.id} className="relative group">
          <div className="flex items-center justify-center w-full h-10 rounded-lg text-slate-400 cursor-default">
            <Icon className="h-5 w-5 flex-shrink-0" />
          </div>
          <div className="absolute left-full ml-2 px-2 py-1 bg-navy-900 text-white text-xs rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-lg">
            {item.label}
          </div>
        </div>
      );
    }

    return (
      <div key={item.id} className="select-none">
        <button
          onClick={() => {
            if (hasChildren) {
              toggleExpand(item.id);
            } else if (item.href) {
              onNavigate(item.href);
            }
          }}
          className={cn(
            "flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium transition-all",
            active && !hasChildren
              ? "bg-navy-800 text-white"
              : "text-slate-400 hover:text-white hover:bg-navy-800/50"
          )}
        >
          <Icon className="h-4 w-4 flex-shrink-0" />
          {!isCollapsed && (
            <>
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-emerald-500 px-1.5 text-[10px] font-medium text-white">
                  {item.badge}
                </span>
              )}
              {hasChildren && (
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 text-slate-500 transition-transform",
                    expanded && "rotate-180"
                  )}
                />
              )}
            </>
          )}
        </button>
        {hasChildren && expanded && !isCollapsed && (
          <div className="ml-2 mt-0.5 space-y-0.5 pl-4 border-l border-navy-700">
            {item.children.map((child) => {
              const ChildIcon = iconMap[child.icon] || Package;
              const childActive = child.href === activeItem;
              return (
                <button
                  key={child.id}
                  onClick={() => child.href && onNavigate(child.href)}
                  className={cn(
                    "flex items-center gap-3 w-full px-3 py-1.5 rounded-lg text-sm transition-all",
                    childActive
                      ? "bg-navy-800 text-white"
                      : "text-slate-400 hover:text-white hover:bg-navy-800/50"
                  )}
                >
                  <ChildIcon className="h-3.5 w-3.5 flex-shrink-0" />
                  <span>{child.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-50 flex flex-col bg-navy-900 transition-all duration-300",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
          isCollapsed ? "w-16" : "w-60"
        )}
      >
        {/* Logo area */}
        <div className={cn(
          "flex items-center h-16 px-4 border-b border-navy-800 flex-shrink-0",
          isCollapsed ? "justify-center" : "justify-between"
        )}>
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500">
                <span className="text-xs font-bold text-white">S</span>
              </div>
              <div>
                <span className="text-sm font-semibold text-white">SUM</span>
                <span className="text-sm font-light text-slate-400"> ERP</span>
              </div>
            </div>
          )}
          {isCollapsed && (
            <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500">
              <span className="text-xs font-bold text-white">S</span>
            </div>
          )}
          <button
            onClick={onClose}
            className="lg:hidden text-slate-400 hover:text-white p-1"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <ScrollArea className="flex-1 px-2 py-3">
          <nav className="space-y-0.5">
            {navigation.map((item) => renderNavItem(item))}
          </nav>
        </ScrollArea>

        {/* Collapse toggle - desktop only */}
        <div className="hidden lg:flex items-center justify-center h-12 border-t border-navy-800 px-2">
          <button
            onClick={onToggleCollapse}
            className="flex items-center justify-center w-full h-8 rounded-lg text-slate-500 hover:text-white hover:bg-navy-800/50 transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4 mr-2" />
                <span className="text-xs">Collapse</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
