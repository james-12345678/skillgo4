import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { LayoutDashboard } from "lucide-react";

const PublicNavigation = () => {
  const { user } = useAuth();

  return (
    <nav className="sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur-md">
      <div className="w-full px-4 sm:px-6">
        <div className="flex h-14 sm:h-16 items-center justify-between">
          {/* Spacer to avoid collision with fixed sidebar button on mobile */}
          <div className="md:hidden w-10" aria-hidden="true" />

          <div className="flex-1" />

          <div className="flex items-center gap-1.5 sm:gap-3">
            {user ? (
              <Link to="/train-your-twin-app">
                <Button
                  size="sm"
                  className="bg-logo-teal hover:bg-logo-teal/90 text-white text-[10px] sm:text-sm px-2 sm:px-4 flex items-center gap-1 sm:gap-2 shadow-sm transition-all font-bold whitespace-nowrap h-8 sm:h-10"
                >
                  <LayoutDashboard className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span>Dashboard</span>
                </Button>
              </Link>
            ) : (
              <div className="flex items-center gap-1.5 sm:gap-3">
                <Link to="/signin">
                  <Button variant="ghost" size="sm" className="text-[11px] sm:text-sm text-foreground hover:text-logo-teal font-medium px-2 h-9 sm:h-10">
                    Sign In
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button
                    size="sm"
                    className="bg-logo-teal hover:bg-logo-teal/90 text-white text-[11px] sm:text-sm px-3 sm:px-4 font-bold shadow-sm h-9 sm:h-10"
                  >
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default PublicNavigation;
