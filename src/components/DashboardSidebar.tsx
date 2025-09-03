import { useState } from "react";
import { 
  LayoutDashboard, 
  BarChart3, 
  FileText, 
  Activity, 
  Settings, 
  Users, 
  Target, 
  TrendingUp,
  ChevronDown,
  ChevronRight,
  Home,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SidebarItem {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  children?: SidebarItem[];
}

const sidebarItems: SidebarItem[] = [
  {
    title: "Overview",
    icon: LayoutDashboard,
    href: "/dashboard"
  },
  {
    title: "Analytics",
    icon: BarChart3,
    children: [
      { title: "Performance Metrics", icon: TrendingUp, href: "/dashboard/analytics/performance" },
      { title: "Trend Analysis", icon: Activity, href: "/dashboard/analytics/trends" },
      { title: "Comparative Data", icon: BarChart3, href: "/dashboard/analytics/comparison" }
    ]
  },
  {
    title: "Reports",
    icon: FileText,
    children: [
      { title: "Sustainability Reports", icon: FileText, href: "/dashboard/reports/sustainability" },
      { title: "Carbon Footprint", icon: Activity, href: "/dashboard/reports/carbon" },
      { title: "Energy Analysis", icon: TrendingUp, href: "/dashboard/reports/energy" },
      { title: "Waste Management", icon: Target, href: "/dashboard/reports/waste" }
    ]
  },
  {
    title: "Goals & Targets",
    icon: Target,
    children: [
      { title: "Current Goals", icon: Target, href: "/dashboard/goals/current" },
      { title: "Progress Tracking", icon: CheckCircle, href: "/dashboard/goals/progress" },
      { title: "Future Planning", icon: Calendar, href: "/dashboard/goals/planning" }
    ]
  },
  {
    title: "Team Management",
    icon: Users,
    children: [
      { title: "Team Members", icon: Users, href: "/dashboard/team/members" },
      { title: "Roles & Permissions", icon: Settings, href: "/dashboard/team/roles" },
      { title: "Training Records", icon: CheckCircle, href: "/dashboard/team/training" }
    ]
  },
  {
    title: "Settings",
    icon: Settings,
    href: "/dashboard/settings"
  }
];

interface SidebarItemProps {
  item: SidebarItem;
  isExpanded: boolean;
  onToggle: (title: string) => void;
  depth?: number;
}

const SidebarItemComponent = ({ item, isExpanded, onToggle, depth = 0 }: SidebarItemProps) => {
  const hasChildren = item.children && item.children.length > 0;
  const isItemExpanded = isExpanded;

  return (
    <div>
      <div className="flex items-center">
        {hasChildren && (
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0 hover:bg-transparent"
            onClick={() => onToggle(item.title)}
          >
            {isItemExpanded ? (
              <ChevronDown className="h-3 w-3" />
            ) : (
              <ChevronRight className="h-3 w-3" />
            )}
          </Button>
        )}
        {!hasChildren && <div className="w-6" />}
        
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "w-full justify-start gap-2 h-8 px-2",
            depth > 0 && "ml-2 text-sm",
            item.href && "hover:bg-primary/10 hover:text-primary"
          )}
        >
          <item.icon className="h-4 w-4" />
          <span>{item.title}</span>
        </Button>
      </div>
      
      {hasChildren && isItemExpanded && (
        <div className="ml-6 mt-1 space-y-1">
          {item.children!.map((child, index) => (
            <SidebarItemComponent
              key={index}
              item={child}
              isExpanded={isExpanded}
              onToggle={onToggle}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export function DashboardSidebar() {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleItem = (title: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(title)) {
      newExpanded.delete(title);
    } else {
      newExpanded.add(title);
    }
    setExpandedItems(newExpanded);
  };

  return (
    <aside className="w-64 bg-background border-r border-border h-full overflow-y-auto">
      <div className="p-4">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-2">Navigation</h2>
          <p className="text-sm text-muted-foreground">Access all dashboard features</p>
        </div>
        
        <nav className="space-y-2">
          {sidebarItems.map((item, index) => (
            <SidebarItemComponent
              key={index}
              item={item}
              isExpanded={expandedItems.has(item.title)}
              onToggle={toggleItem}
            />
          ))}
        </nav>

        {/* Quick Actions */}
        <div className="mt-8 pt-6 border-t border-border">
          <h3 className="text-sm font-medium text-foreground mb-3">Quick Actions</h3>
          <div className="space-y-2">
            <Button variant="outline" size="sm" className="w-full justify-start gap-2">
              <AlertCircle className="h-4 w-4" />
              Report Issue
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start gap-2">
              <Clock className="h-4 w-4" />
              Schedule Meeting
            </Button>
            <Button variant="outline" size="sm" className="w-full justify-start gap-2">
              <Home className="h-4 w-4" />
              Back to Website
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
}
