import type { ReactNode } from "react";
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  User,
  X,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: ReactNode;
  sidebarActions?: ReactNode;
}

export function AppShell({ children, sidebarActions }: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const sidebar = (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-border bg-sidebar text-sidebar-foreground transition-all duration-300",
        collapsed ? "w-[76px]" : "w-[280px]",
      )}
    >
      <div className="flex h-16 items-center gap-3 px-4">
        <Link
          className="flex min-w-0 flex-1 items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          to="/dashboard"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm">
            <FileText className="size-5" />
          </span>
          {!collapsed && (
            <span className="truncate text-base font-semibold tracking-normal">DraftFlow</span>
          )}
        </Link>
        <Button
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden lg:inline-flex"
          onClick={() => setCollapsed((value) => !value)}
          size="icon-sm"
          type="button"
          variant="ghost"
        >
          {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
        </Button>
        <Button
          aria-label="Close navigation"
          className="lg:hidden"
          onClick={() => setMobileOpen(false)}
          size="icon-sm"
          type="button"
          variant="ghost"
        >
          <X />
        </Button>
      </div>

      <div className="px-3">
        <Link
          className={cn(
            "flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors hover:bg-sidebar-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            location.pathname === "/dashboard" && "bg-background text-foreground shadow-sm",
            collapsed && "justify-center px-0",
          )}
          to="/dashboard"
        >
          <LayoutDashboard className="size-4 shrink-0" />
          {!collapsed && <span>Dashboard</span>}
        </Link>
      </div>

      <Separator className="my-4" />

      {sidebarActions && (
        <div className={cn("px-3", collapsed && "px-2")}>{sidebarActions}</div>
      )}

      <div className="mt-auto p-3">
        <div
          className={cn(
            "mb-3 flex items-center gap-3 rounded-md border border-border bg-background/70 p-3",
            collapsed && "justify-center p-2",
          )}
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
            <User className="size-4" />
          </span>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{user?.email ?? "Signed in"}</p>
              <p className="truncate text-xs text-muted-foreground">Workspace member</p>
            </div>
          )}
        </div>
        <div className={cn("flex items-center gap-2", collapsed && "flex-col")}>
          <ThemeToggle className="shrink-0" />
          <Button
            aria-label="Logout"
            className={cn("w-full", collapsed && "w-10")}
            onClick={handleLogout}
            size={collapsed ? "icon" : "default"}
            type="button"
            variant="outline"
          >
            <LogOut />
            {!collapsed && <span>Logout</span>}
          </Button>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <div className="hidden lg:block">{sidebar}</div>

        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              aria-label="Close navigation overlay"
              className="absolute inset-0 bg-black/40"
              onClick={() => setMobileOpen(false)}
              type="button"
            />
            <div className="relative h-full w-[min(88vw,320px)]">{sidebar}</div>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background/85 px-4 backdrop-blur-xl lg:hidden">
            <Button
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
              size="icon"
              type="button"
              variant="ghost"
            >
              <Menu />
            </Button>
            <Link className="flex items-center gap-2 font-semibold" to="/dashboard">
              <FileText className="size-4" />
              DraftFlow
            </Link>
            <Button
              aria-label="Go back"
              disabled={location.pathname === "/dashboard"}
              onClick={() => navigate(-1)}
              size="icon"
              type="button"
              variant="ghost"
            >
              {location.pathname === "/dashboard" ? <ChevronRight /> : <ChevronLeft />}
            </Button>
          </header>
          {children}
        </div>
      </div>
    </div>
  );
}
