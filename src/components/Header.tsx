import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { Recycle, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export function Header() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-lg border-b border-border shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2" onClick={closeMobileMenu}>

            {/* For icon to change when switched from dark mode to light mode and vie versa */}
            <img 
              src="/public/icon-dark.png" 
              alt="Icon White" 
              className="h-6 w-6 hidden dark:block"
            />

            <img 
              src="/public/icon-white.png" 
              alt="Icon Dark" 
              className="h-6 w-6 dark:hidden"
            />
            <div>
              <h1 className="text-lg font-bold text-foreground">MINERVA</h1>
              <p className="text-xs text-muted-foreground">AI-Driven Sustainability</p>
            </div>
          </Link>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link 
            to="/features" 
            className={`transition-smooth ${
              isActive('/features') 
                ? 'text-foreground font-medium' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Features
          </Link>
          <Link 
            to="/process" 
            className={`transition-smooth ${
              isActive('/process') 
                ? 'text-foreground font-medium' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Process
          </Link>
          <Link 
            to="/insights" 
            className={`transition-smooth ${
              isActive('/insights') 
                ? 'text-foreground font-medium' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Insights
          </Link>
          <Link 
            to="/reports" 
            className={`transition-smooth ${
              isActive('/reports') 
                ? 'text-foreground font-medium' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Reports
          </Link>
           <Link 
    to="/standards" 
    className={`transition-smooth ${
      isActive('/standards') 
        ? 'text-foreground font-medium' 
        : 'text-muted-foreground hover:text-foreground'
    }`}
  >
    Standards
  </Link>
  <Link 
  to="/compliance" 
  className={`transition-smooth ${
    isActive('/compliance') 
      ? 'text-foreground font-medium' 
      : 'text-muted-foreground hover:text-foreground'
  }`}
>
  Compliance
</Link>

        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="professional" size="sm" className="hidden sm:flex">
            Get Started
          </Button>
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
            <Link 
              to="/features" 
              className={`block py-3 px-4 rounded-lg transition-smooth ${
                isActive('/features') 
                  ? 'bg-primary/10 text-primary font-medium' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
              onClick={closeMobileMenu}
            >
              Features
            </Link>
            <Link 
              to="/process" 
              className={`block py-3 px-4 rounded-lg transition-smooth ${
                isActive('/process') 
                  ? 'bg-primary/10 text-primary font-medium' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
              onClick={closeMobileMenu}
            >
              Process
            </Link>
            <Link 
              to="/insights" 
              className={`block py-3 px-4 rounded-lg transition-smooth ${
                isActive('/insights') 
                  ? 'bg-primary/10 text-primary font-medium' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
              onClick={closeMobileMenu}
            >
              Insights
            </Link>
            <Link 
              to="/reports" 
              className={`block py-3 px-4 rounded-lg transition-smooth ${
                isActive('/reports') 
                  ? 'bg-primary/10 text-primary font-medium' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
              onClick={closeMobileMenu}
            >
              Reports
            </Link>
            <Link
  to="/compliance"
  className={`${
    location.pathname === "/compliance"
      ? "text-primary font-semibold"
      : "text-muted-foreground"
  } hover:text-foreground transition-colors`}
>
  Compliance
</Link>

          </nav>
        </div>
      )}
    </header>
  );
}