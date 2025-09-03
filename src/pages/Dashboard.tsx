import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { DashboardLayout } from "@/components/DashboardLayout";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  DollarSign, 
  Activity, 
  Target,
  Calendar,
  FileText,
  Settings,
  Bell,
  Search,
  Filter
} from "lucide-react";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  // Sample data for charts
  const sustainabilityData = [
    { month: "Jan", carbon: 65, energy: 45, waste: 30, water: 55 },
    { month: "Feb", carbon: 59, energy: 42, waste: 28, water: 52 },
    { month: "Mar", carbon: 80, energy: 38, waste: 25, water: 48 },
    { month: "Apr", carbon: 81, energy: 35, waste: 22, water: 45 },
    { month: "May", carbon: 56, energy: 32, waste: 20, water: 42 },
    { month: "Jun", carbon: 55, energy: 30, waste: 18, water: 40 },
  ];

  const pieData = [
    { name: "Renewable Energy", value: 45, color: "#10b981" },
    { name: "Energy Efficiency", value: 30, color: "#3b82f6" },
    { name: "Waste Reduction", value: 15, color: "#f59e0b" },
    { name: "Water Conservation", value: 10, color: "#06b6d4" },
  ];

  const kpiData = [
    {
      title: "Carbon Footprint",
      value: "2.4",
      unit: "tons CO2e",
      change: -12.5,
      trend: "down",
      icon: Activity,
      color: "text-green-600"
    },
    {
      title: "Energy Consumption",
      value: "1,247",
      unit: "kWh",
      change: -8.2,
      trend: "down",
      icon: Target,
      color: "text-blue-600"
    },
    {
      title: "Waste Reduction",
      value: "23.5",
      unit: "%",
      change: 15.8,
      trend: "up",
      icon: TrendingUp,
      color: "text-purple-600"
    },
    {
      title: "Water Usage",
      value: "156",
      unit: "m³",
      change: -5.3,
      trend: "down",
      icon: TrendingDown,
      color: "text-cyan-600"
    }
  ];

  const recentActivities = [
    { id: 1, action: "Energy audit completed", time: "2 hours ago", type: "audit" },
    { id: 2, action: "New sustainability goal set", time: "4 hours ago", type: "goal" },
    { id: 3, action: "Waste report generated", time: "6 hours ago", type: "report" },
    { id: 4, action: "Carbon offset purchased", time: "1 day ago", type: "offset" },
    { id: 5, action: "Team training completed", time: "2 days ago", type: "training" },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "audit": return <Activity className="h-4 w-4 text-blue-500" />;
      case "goal": return <Target className="h-4 w-4 text-green-500" />;
      case "report": return <FileText className="h-4 w-4 text-purple-500" />;
      case "offset": return <TrendingUp className="h-4 w-4 text-orange-500" />;
      case "training": return <Users className="h-4 w-4 text-cyan-500" />;
      default: return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <DashboardLayout>
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Sustainability Dashboard</h1>
          <p className="text-muted-foreground">Monitor and track your organization's sustainability metrics</p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search metrics, reports, or activities..."
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filters
          </Button>
          <Button className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Settings
          </Button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpiData.map((kpi, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {kpi.title}
                </CardTitle>
                <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{kpi.value}</div>
                <p className="text-xs text-muted-foreground mb-2">{kpi.unit}</p>
                <div className="flex items-center gap-2">
                  {kpi.trend === "up" ? (
                    <TrendingUp className="h-3 w-3 text-green-500" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-500" />
                  )}
                  <span className={`text-xs ${kpi.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                    {kpi.change > 0 ? "+" : ""}{kpi.change}%
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="activities">Activities</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Sustainability Trends Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Sustainability Trends</CardTitle>
                  <CardDescription>Monthly performance across key metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={sustainabilityData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="carbon" stroke="#ef4444" strokeWidth={2} />
                      <Line type="monotone" dataKey="energy" stroke="#3b82f6" strokeWidth={2} />
                      <Line type="monotone" dataKey="waste" stroke="#f59e0b" strokeWidth={2} />
                      <Line type="monotone" dataKey="water" stroke="#06b6d4" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Resource Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Resource Distribution</CardTitle>
                  <CardDescription>Current allocation of sustainability resources</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Progress Bars */}
            <Card>
              <CardHeader>
                <CardTitle>Sustainability Goals Progress</CardTitle>
                <CardDescription>Track progress towards annual targets</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Carbon Neutrality</span>
                    <span>75%</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>100% Renewable Energy</span>
                    <span>60%</span>
                  </div>
                  <Progress value={60} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Zero Waste</span>
                    <span>45%</span>
                  </div>
                  <Progress value={45} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Water Conservation</span>
                    <span>80%</span>
                  </div>
                  <Progress value={80} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Bar Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Performance Comparison</CardTitle>
                  <CardDescription>Compare current month with previous month</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={sustainabilityData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="carbon" fill="#ef4444" />
                      <Bar dataKey="energy" fill="#3b82f6" />
                      <Bar dataKey="waste" fill="#f59e0b" />
                      <Bar dataKey="water" fill="#06b6d4" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Area Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Cumulative Impact</CardTitle>
                  <CardDescription>Total environmental impact over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={sustainabilityData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Area type="monotone" dataKey="carbon" stackId="1" stroke="#ef4444" fill="#ef4444" />
                      <Area type="monotone" dataKey="energy" stackId="1" stroke="#3b82f6" fill="#3b82f6" />
                      <Area type="monotone" dataKey="waste" stackId="1" stroke="#f59e0b" fill="#f59e0b" />
                      <Area type="monotone" dataKey="water" stackId="1" stroke="#06b6d4" fill="#06b6d4" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Q4 2024 Sustainability Report", date: "Dec 31, 2024", status: "draft" },
                { title: "Annual Carbon Footprint Analysis", date: "Dec 15, 2024", status: "published" },
                { title: "Energy Efficiency Assessment", date: "Nov 30, 2024", status: "published" },
                { title: "Waste Management Review", date: "Nov 15, 2024", status: "published" },
                { title: "Water Conservation Report", date: "Oct 31, 2024", status: "published" },
                { title: "Sustainability Training Summary", date: "Oct 15, 2024", status: "published" },
              ].map((report, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <CardTitle className="text-base">{report.title}</CardTitle>
                    <CardDescription>{report.date}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Badge variant={report.status === "published" ? "default" : "secondary"}>
                      {report.status}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Activities Tab */}
          <TabsContent value="activities" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activities</CardTitle>
                <CardDescription>Latest sustainability actions and updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-4 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                      <div className="flex-shrink-0">
                        {getActivityIcon(activity.type)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        View Details
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
    </DashboardLayout>
  );
};

export default Dashboard;
