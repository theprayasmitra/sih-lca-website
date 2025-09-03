import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { 
  Menu, 
  X, 
  User,
  LogOut
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export function DashboardHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-lg border-b border-border shadow-sm">
             <div className="w-full px-3 sm:px-4 h-16 flex items-center justify-between">
         <div className="flex items-center gap-2 -ml-1">
           <Link to="/" className="flex items-center gap-2">
             {/* For icon to change when switched from dark mode to light mode and vice versa */}
             <img 
               src="/icon-dark.png" 
               alt="Icon White" 
               className="h-5 w-5 sm:h-6 sm:w-6 hidden dark:block"
             />
             <img 
               src="/icon-white.png" 
               alt="Icon Dark" 
               className="h-5 w-5 sm:h-6 sm:w-6 dark:hidden"
             />
             <div>
               <h1 className="text-base sm:text-lg font-bold text-foreground">MINERVA</h1>
               <p className="text-xs text-muted-foreground">Dashboard</p>
             </div>
           </Link>
         </div>
        


        <div className="flex items-center gap-2">
          <ThemeToggle />
          
          {/* User Menu */}
          <div className="hidden sm:flex items-center gap-2">
            <Button variant="ghost" size="sm" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Admin User
            </Button>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden"
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-background border-b border-border shadow-lg">
          <nav className="container mx-auto px-4 py-4 space-y-2">
            <Button variant="ghost" className="w-full justify-start gap-2">
              <User className="h-4 w-4" />
              Admin User
            </Button>
            <Button variant="outline" className="w-full justify-start gap-2">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
