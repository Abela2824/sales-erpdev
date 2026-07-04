import { useState } from "react";
import {
  Search, Bell, Menu, ChevronDown, Settings, User, LogOut,
  HelpCircle, Keyboard,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { mockNotifications } from "@/lib/mock-data";

interface TopNavProps {
  onMenuClick: () => void;
}

export function TopNav({ onMenuClick }: TopNavProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const unreadCount = mockNotifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-30 flex items-center h-16 px-4 lg:px-6 bg-white border-b border-slate-200">
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="lg:hidden mr-3 text-slate-600 hover:text-slate-900 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Search */}
      <div className="flex-1 flex items-center max-w-md">
        <div className="relative w-full hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-full h-9 pl-9 pr-3 text-sm rounded-lg border border-slate-200 bg-slate-50 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:bg-white transition-all"
            onFocus={() => setSearchOpen(true)}
            onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
          />
          {searchOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 p-2 bg-white border border-slate-200 rounded-xl shadow-dropdown z-50">
              <div className="text-xs text-slate-500 px-2 py-1.5">Recent searches</div>
              {["Invoice INV-2025-001", "Employee Sarah Chen", "Purchase Order PO-2025", "Warehouse inventory"].map((item) => (
                <button
                  key={item}
                  className="w-full text-left px-2 py-1.5 text-sm text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-1 ml-auto">
        {/* Keyboard shortcut hint */}
        <div className="hidden lg:flex items-center gap-1 px-2 py-1 text-xs text-slate-400 border border-slate-200 rounded-md mr-2">
          <span className="text-[10px] font-mono">⌘K</span>
        </div>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="relative p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-medium text-white">
                  {unreadCount}
                </span>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel className="flex items-center justify-between">
              <span>Notifications</span>
              <span className="text-xs text-slate-400 font-normal">{unreadCount} unread</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="max-h-72 overflow-y-auto">
              {mockNotifications.slice(0, 5).map((notif) => (
                <button
                  key={notif.id}
                  className={cn(
                    "w-full text-left px-3 py-2.5 hover:bg-slate-50 transition-colors",
                    !notif.read && "bg-slate-50/50"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className={cn(
                      "w-2 h-2 rounded-full mt-1.5 flex-shrink-0",
                      notif.type === "success" && "bg-emerald-500",
                      notif.type === "warning" && "bg-amber-500",
                      notif.type === "error" && "bg-red-500",
                      notif.type === "info" && "bg-blue-500",
                    )} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-slate-900">{notif.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">{notif.message}</div>
                    </div>
                    {!notif.read && (
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                    )}
                  </div>
                </button>
              ))}
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="justify-center text-slate-500 text-xs">
              View all notifications
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 ml-2 p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
              <Avatar className="h-7 w-7">
                <AvatarFallback className="text-xs bg-navy-900 text-white">SC</AvatarFallback>
              </Avatar>
              <div className="hidden lg:flex items-center gap-1">
                <div className="text-left">
                  <div className="text-sm font-medium text-slate-900 leading-none">Sarah Chen</div>
                  <div className="text-xs text-slate-500 mt-0.5">Admin</div>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem>
              <HelpCircle className="mr-2 h-4 w-4" />
              Help
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Keyboard className="mr-2 h-4 w-4" />
              Keyboard shortcuts
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
