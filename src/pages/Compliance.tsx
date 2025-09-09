import { Breadcrumb } from "@/components/Breadcrumb";
import { Footer } from "@/components/Footer";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LabelList,
} from "recharts";

// ✅ Data for Surface Mining
const surfaceMiningData = [
  { parameter: "Carbon Emissions", "2023": 140, "2024": 120 },
  { parameter: "Fossil Fuels Used", "2023": 100, "2024": 80 },
  { parameter: "Water Consumption", "2023": 220, "2024": 200 },
  { parameter: "Transportation", "2023": 170, "2024": 150 },
];

// ✅ Data for Underground Mining
const undergroundMiningData = [
  { parameter: "Carbon Emissions", "2023": 110, "2024": 90 },
  { parameter: "Fossil Fuels Used", "2023": 85, "2024": 70 },
  { parameter: "Water Consumption", "2023": 180, "2024": 160 },
  { parameter: "Transportation", "2023": 140, "2024": 120 },
];

export default function Compliance() {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-20">
        <section className="pt-4 pb-20 px-4 bg-background">
          <div className="container mx-auto max-w-6xl">
            {/* Breadcrumb */}
            <Breadcrumb currentPage="Compliance" />

            {/* Page Title */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-400">
              Compliance Dashboards
            </h1>
            <p className="text-center mb-8 sm:mb-12 max-w-3xl mx-auto text-teal-600 text-sm sm:text-base">
              Compare environmental footprints for different operations (2023 vs. 2024) to ensure compliance and monitor sustainability improvements.
            </p>

            {/* ✅ Info Card */}
            <div className="bg-card shadow-md rounded-2xl p-4 sm:p-6 mb-8 sm:mb-10 border border-teal-200">
              <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-teal-500">
                Why Compliance Matters
              </h2>
              <p className="text-sm sm:text-base text-teal-700 leading-relaxed">
                Compliance ensures adherence to laws and standards while promoting sustainability, reducing risks, and building trust with stakeholders.
              </p>
            </div>

            {/* ✅ Surface Mining Chart */}
            <div className="bg-card border shadow-lg rounded-2xl p-4 sm:p-8 mb-8 sm:mb-12 border-gray-100">
              <h2 className="text-lg sm:text-2xl font-semibold mb-4 sm:mb-6 text-blue-600 text-center">
                Surface Mining – Environmental Footprints
              </h2>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={surfaceMiningData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                >
                  <defs>
                    <linearGradient id="grad2023Surface" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f97316" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#ea580c" stopOpacity={0.8} />
                    </linearGradient>
                    <linearGradient id="grad2024Surface" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#059669" stopOpacity={0.8} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" strokeWidth={0.5} />
                  <XAxis 
                    dataKey="parameter" 
                    tick={{ fill: "#475569", fontWeight: "600", fontSize: 12 }} 
                    axisLine={{ stroke: "#e2e8f0", strokeWidth: 1 }}
                  />
                  <YAxis 
                    tick={{ fill: "#64748b", fontSize: 11 }} 
                    axisLine={{ stroke: "#e2e8f0", strokeWidth: 1 }}
                    tickLine={{ stroke: "#e2e8f0" }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "white", 
                      border: "1px solid #e2e8f0", 
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
                    }}
                  />
                  <Legend 
                    wrapperStyle={{ paddingTop: "20px" }}
                    iconType="circle"
                    iconSize={8}
                  />
                  <Bar
                    dataKey="2023"
                    fill="url(#grad2023Surface)"
                    name="2023"
                    radius={[4, 4, 0, 0]}
                    barSize={40}
                  >
                    <LabelList 
                      dataKey="2023" 
                      position="top" 
                      fill="#475569" 
                      fontWeight={600} 
                      fontSize={12} 
                    />
                  </Bar>
                  <Bar
                    dataKey="2024"
                    fill="url(#grad2024Surface)"
                    name="2024"
                    radius={[4, 4, 0, 0]}
                    barSize={40}
                  >
                    <LabelList 
                      dataKey="2024" 
                      position="top" 
                      fill="#475569" 
                      fontWeight={600} 
                      fontSize={12} 
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* ✅ Underground Mining Chart */}
            <div className="bg-card border shadow-lg rounded-2xl p-4 sm:p-8 border-gray-100">
              <h2 className="text-lg sm:text-2xl font-semibold mb-4 sm:mb-6 text-green-600 text-center">
                Underground Mining – Environmental Footprints
              </h2>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={undergroundMiningData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                >
                  <defs>
                    <linearGradient id="grad2023Underground" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#7c3aed" stopOpacity={0.8} />
                    </linearGradient>
                    <linearGradient id="grad2024Underground" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#0891b2" stopOpacity={0.8} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" strokeWidth={0.5} />
                  <XAxis 
                    dataKey="parameter" 
                    tick={{ fill: "#475569", fontWeight: "600", fontSize: 12 }} 
                    axisLine={{ stroke: "#e2e8f0", strokeWidth: 1 }}
                  />
                  <YAxis 
                    tick={{ fill: "#64748b", fontSize: 11 }} 
                    axisLine={{ stroke: "#e2e8f0", strokeWidth: 1 }}
                    tickLine={{ stroke: "#e2e8f0" }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "white", 
                      border: "1px solid #e2e8f0", 
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
                    }}
                  />
                  <Legend 
                    wrapperStyle={{ paddingTop: "20px" }}
                    iconType="circle"
                    iconSize={8}
                  />
                  <Bar
                    dataKey="2023"
                    fill="url(#grad2023Underground)"
                    name="2023"
                    radius={[4, 4, 0, 0]}
                    barSize={40}
                  >
                    <LabelList 
                      dataKey="2023" 
                      position="top" 
                      fill="#475569" 
                      fontWeight={600} 
                      fontSize={12} 
                    />
                  </Bar>
                  <Bar
                    dataKey="2024"
                    fill="url(#grad2024Underground)"
                    name="2024"
                    radius={[4, 4, 0, 0]}
                    barSize={40}
                  >
                    <LabelList 
                      dataKey="2024" 
                      position="top" 
                      fill="#475569" 
                      fontWeight={600} 
                      fontSize={12} 
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
