// Top navigation shown for authenticated routes only.
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/app/providers";
import { Button } from "@/components/ui/button";
export function Navigation() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  if (!user || pathname === "/login" || pathname === "/register" || pathname === "/") {
    return null;
  }
  const isActive = (path) => pathname === path;
  return (
    <nav className="bg-background border-b border-border sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/dashboard" className="text-xl font-bold text-foreground">
            Account Manager
          </Link>
          <div className="flex gap-2">
            <Link to="/dashboard">
              <Button variant={isActive("/dashboard") ? "default" : "ghost"} size="sm">
                Dashboard
              </Button>
            </Link>
            <Link to="/account">
              <Button variant={isActive("/account") ? "default" : "ghost"} size="sm">
                Profile
              </Button>
            </Link>
            <Link to="/settings">
              <Button variant={isActive("/settings") ? "default" : "ghost"} size="sm">
                Settings
              </Button>
            </Link>
            <Link to="/security">
              <Button variant={isActive("/security") ? "default" : "ghost"} size="sm">
                Security
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
