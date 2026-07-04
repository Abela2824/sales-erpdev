import { useState, useCallback } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { TopNav } from "@/components/layout/top-nav";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState("/");

  const handleNavigate = useCallback((href: string) => {
    setCurrentPage(href);
    setSidebarOpen(false);
    window.history.pushState({}, "", href);
    // Dispatch a custom event to let pages react to navigation
    window.dispatchEvent(new CustomEvent("navigate", { detail: href }));
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-bg">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        isCollapsed={sidebarCollapsed}
        onClose={() => setSidebarOpen(false)}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        activeItem={currentPage}
        onNavigate={handleNavigate}
      />

      {/* Main content area */}
      <div className="flex flex-col flex-1 min-w-0">
        <TopNav onMenuClick={() => setSidebarOpen(true)} />

        <main className={cn(
          "flex-1 overflow-auto",
          "px-4 lg:px-8 py-6"
        )}>
          {children}
        </main>
      </div>
    </div>
  );
}
