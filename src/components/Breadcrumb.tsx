import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbProps {
  currentPage: string;
}

export function Breadcrumb({ currentPage }: BreadcrumbProps) {
  const location = useLocation();

  return (
    <nav className="flex items-center space-x-1 text-sm text-muted-foreground mb-5 mt-1 pt-1">
      <Link 
        to="/" 
        className="flex items-center hover:text-foreground transition-colors"
      >
        <Home className="h-4 w-4 mr-1" />
        Home
      </Link>
      <ChevronRight className="h-4 w-4" />
      <span className="text-foreground font-medium">{currentPage}</span>
    </nav>
  );
}
