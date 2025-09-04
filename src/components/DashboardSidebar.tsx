
import { 
  LayoutDashboard, 
  Home,
  AlertCircle,
  Calculator
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate, Link } from "react-router-dom";

interface SidebarItem {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
}

const sidebarItems: SidebarItem[] = [
  {
    title: "Overview",
    icon: LayoutDashboard,
    href: "/dashboard"
  },
  {
    title: "ML Predictor",
    icon: Calculator,
    href: "/dashboard/ml"
  }
];

interface SidebarItemProps {
  item: SidebarItem;
}

const SidebarItemComponent = ({ item }: SidebarItemProps) => {
  const navigate = useNavigate();
  
  const handleClick = () => {
    if (item.href) {
      navigate(item.href);
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      className="w-full justify-start gap-2 h-7 sm:h-8 px-2 hover:bg-primary/10 hover:text-primary text-xs sm:text-sm"
      onClick={handleClick}
    >
      <item.icon className="h-3 w-3 sm:h-4 sm:w-4" />
      <span>{item.title}</span>
    </Button>
  );
};

export function DashboardSidebar() {
  const navigate = useNavigate();

  return (
    <aside className="w-48 sm:w-56 lg:w-64 bg-background border-r border-border h-full overflow-y-auto">
      <div className="p-3 sm:p-4">
        <div className="mb-4 sm:mb-6">
          <h2 className="text-base sm:text-lg font-semibold text-foreground mb-2">Navigation</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">Access all dashboard features</p>
        </div>
        
        <nav className="space-y-1 sm:space-y-2">
          {sidebarItems.map((item, index) => (
            <SidebarItemComponent
              key={index}
              item={item}
            />
          ))}
        </nav>

        {/* Quick Actions */}
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-border">
          <h3 className="text-xs sm:text-sm font-medium text-foreground mb-2 sm:mb-3">Quick Actions</h3>
          <div className="space-y-1 sm:space-y-2">
            <Button variant="outline" size="sm" className="w-full justify-start gap-2">
              <AlertCircle className="h-4 w-4" />
              Report Issue
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full justify-start gap-2"
              onClick={() => navigate('/')}
            >
              <Home className="h-4 w-4" />
              Back to Website
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
}
