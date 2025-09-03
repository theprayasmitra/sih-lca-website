import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { Progress } from "@/components/ui/progress";
import { DashboardLayout } from "@/components/DashboardLayout";
import { 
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
  Cell
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  Target
} from "lucide-react";

const Dashboard = () => {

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



  return (
    <DashboardLayout>
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Sustainability Dashboard</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Monitor and track your organization's sustainability metrics</p>
        </div>



        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {kpiData.map((kpi, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
                  {kpi.title}
                </CardTitle>
                <kpi.icon className={`h-3 w-3 sm:h-4 sm:w-4 ${kpi.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-xl sm:text-2xl font-bold text-foreground">{kpi.value}</div>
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

        {/* Main Content */}
        <div className="space-y-4 sm:space-y-6">


            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Sustainability Trends Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base sm:text-lg">Sustainability Trends</CardTitle>
                  <CardDescription className="text-xs sm:text-sm">Monthly performance across key metrics</CardDescription>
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
                  <CardTitle className="text-base sm:text-lg">Resource Distribution</CardTitle>
                  <CardDescription className="text-xs sm:text-sm">Current allocation of sustainability resources</CardDescription>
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
                <CardTitle className="text-base sm:text-lg">Sustainability Goals Progress</CardTitle>
                <CardDescription className="text-xs sm:text-sm">Track progress towards annual targets</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4">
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
        </div>
    </DashboardLayout>
  );
};

export default Dashboard;
