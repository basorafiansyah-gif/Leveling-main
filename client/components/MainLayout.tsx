import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Target, Zap, BarChart3, User, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

interface MainLayoutProps {
  children: ReactNode;
  showNav?: boolean;
}

export default function MainLayout({
  children,
  showNav = true,
}: MainLayoutProps) {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  if (!showNav) {
    return <>{children}</>;
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-1 pb-20 md:pb-0">{children}</main>

      {/* Bottom Navigation - Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-border shadow-lg z-50">
        <div className="flex items-center justify-around h-16">
          <Link
            to="/dashboard"
            className={cn(
              "flex flex-col items-center justify-center w-full h-full gap-1 text-xs transition-colors",
              isActive("/dashboard")
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Home size={24} />
            <span>Home</span>
          </Link>
          <Link
            to="/goals"
            className={cn(
              "flex flex-col items-center justify-center w-full h-full gap-1 text-xs transition-colors",
              isActive("/goals")
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Target size={24} />
            <span>Goals</span>
          </Link>
          <Link
            to="/challenges"
            className={cn(
              "flex flex-col items-center justify-center w-full h-full gap-1 text-xs transition-colors",
              isActive("/challenges")
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Zap size={24} />
            <span>Challenge</span>
          </Link>
          <Link
            to="/stats"
            className={cn(
              "flex flex-col items-center justify-center w-full h-full gap-1 text-xs transition-colors",
              isActive("/stats")
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <BarChart3 size={24} />
            <span>Statistik</span>
          </Link>
          <Link
            to="/profile"
            className={cn(
              "flex flex-col items-center justify-center w-full h-full gap-1 text-xs transition-colors",
              isActive("/profile")
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <User size={24} />
            <span>Profile</span>
          </Link>
        </div>
      </nav>

      {/* Top Navigation - Desktop */}
      <nav className="hidden md:flex h-16 bg-white border-b border-border items-center px-8 gap-8 fixed top-0 left-0 right-0 z-40">
        <Link
          to="/"
          className="text-xl font-bold bg-gradient-to-r from-brand-purple to-brand-pink bg-clip-text text-transparent"
        >
          Leveling
        </Link>
        <div className="flex items-center gap-8 ml-auto">
          <Link
            to="/dashboard"
            className={cn(
              "text-sm font-medium transition-colors",
              isActive("/dashboard")
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Home
          </Link>
          <Link
            to="/goals"
            className={cn(
              "text-sm font-medium transition-colors",
              isActive("/goals")
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Goals
          </Link>
          <Link
            to="/challenges"
            className={cn(
              "text-sm font-medium transition-colors",
              isActive("/challenges")
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Challenges
          </Link>
          <Link
            to="/stats"
            className={cn(
              "text-sm font-medium transition-colors",
              isActive("/stats")
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Statistics
          </Link>
          <Link
            to="/pet"
            className={cn(
              "text-sm font-medium transition-colors",
              isActive("/pet")
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            My Pet
          </Link>
          <Link
            to="/shop"
            className={cn(
              "text-sm font-medium transition-colors",
              isActive("/shop")
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <ShoppingBag size={20} />
          </Link>
          <Link
            to="/profile"
            className={cn(
              "text-sm font-medium transition-colors",
              isActive("/profile")
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <User size={20} />
          </Link>
        </div>
      </nav>
    </div>
  );
}
