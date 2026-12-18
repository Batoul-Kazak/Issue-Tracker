import { Outlet, Link, useLocation } from "react-router-dom";
import { useAuth } from "@/context/auth-context";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Moon, Sun, LogOut } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function DashboardLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const { user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navigation = [
    { name: "Dashboard", href: "/" },
    { name: "Projects", href: "/projects" },
  ];

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-brand-700 dark:bg-surface-dark border-r border-brand-500/20 dark:border-gray-700 min-h-screen hidden md:flex flex-col">
        <div className="p-6">
          <h1 className="text-heading font-bold text-white dark:text-brand-100">
            Issue Tracker
          </h1>
        </div>
        <nav className="px-4 flex-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`block px-4 py-2 rounded-lg mb-1 transition-colors ${
                  isActive
                    ? "bg-brand-500 text-white font-medium"
                    : "text-brand-100 hover:bg-brand-500/20"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-sm flex items-center justify-between px-4 md:px-8">
          <nav className="flex gap-4 md:hidden">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-sm font-medium ${
                    isActive
                      ? "text-brand-500"
                      : "text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="hidden md:block" />
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="text-gray-600 dark:text-brand-100 hover:bg-gray-100 dark:hover:bg-brand-700"
            >
              {isDark ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-gray-600 dark:text-brand-100 hover:bg-destructive hover:text-white"
            >
              <LogOut className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
            <Link to="/profile">
              <Avatar className="h-10 w-10 place-self-center cursor-pointer">
                <AvatarFallback className="text-lg bg-brand-500 text-white">
                  {user?.name.slice(0, 1).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
