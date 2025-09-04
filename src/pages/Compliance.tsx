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
  { parameter: "Carbon Emissions", today: 140, yesterday: 120 },
  { parameter: "Fossil Fuels Used", today: 100, yesterday: 80 },
  { parameter: "Water Consumption", today: 220, yesterday: 200 },
  { parameter: "Transportation", today: 170, yesterday: 150 },
];

// ✅ Data for Underground Mining
const undergroundMiningData = [
  { parameter: "Carbon Emissions", today: 110, yesterday: 90 },
  { parameter: "Fossil Fuels Used", today: 85, yesterday: 70 },
  { parameter: "Water Consumption", today: 180, yesterday: 160 },
  { parameter: "Transportation", today: 140, yesterday: 120 },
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
            <h1 className="text-3xl lg:text-4xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-400">
              Compliance Dashboards
            </h1>
            <p className="text-center mb-12 max-w-3xl mx-auto text-teal-600">
              Compare environmental footprints for different operations (Today vs. Yesterday) to ensure compliance and monitor sustainability.
            </p>

            {/* ✅ Info Card */}
            <div className="bg-card shadow-md rounded-2xl p-6 mb-10 border border-teal-200">
              <h2 className="text-xl font-semibold mb-4 text-teal-500">
                Why Compliance Matters
              </h2>
              <p className="text-teal-700 leading-relaxed">
                Compliance ensures adherence to laws and standards while promoting sustainability, reducing risks, and building trust with stakeholders.
              </p>
            </div>

            {/* ✅ Surface Mining Chart */}
            <div className="bg-card border shadow-md rounded-xl p-6 mb-12">
              <h2 className="text-2xl font-semibold mb-4 text-blue-400">
                Surface Mining – Environmental Footprints
              </h2>

              <ResponsiveContainer width="100%" height={400}>
                <BarChart
                  data={surfaceMiningData}
                  margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
                >
                  <defs>
                    <linearGradient id="gradYesterdaySurface" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f87171" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#b91c1c" stopOpacity={0.9} />
                    </linearGradient>
                    <linearGradient id="gradTodaySurface" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34d399" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#065f46" stopOpacity={0.9} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="parameter" tick={{ fill: "#1e3a8a", fontWeight: "600" }} />
                  <YAxis tick={{ fill: "#065f46" }} />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="yesterday"
                    fill="url(#gradYesterdaySurface)"
                    name="Yesterday"
                    radius={[6, 6, 0, 0]}
                  >
                    <LabelList dataKey="yesterday" position="top" fill="url(#gradYesterdaySurface)" fontWeight={700} fontSize={14} />
                  </Bar>
                  <Bar
                    dataKey="today"
                    fill="url(#gradTodaySurface)"
                    name="Today"
                    radius={[6, 6, 0, 0]}
                  >
                    <LabelList dataKey="today" position="top" fill="url(#gradTodaySurface)" fontWeight={700} fontSize={14} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* ✅ Underground Mining Chart */}
            <div className="bg-card border shadow-md rounded-xl p-6">
              <h2 className="text-2xl font-semibold mb-4 text-green-400">
                Underground Mining – Environmental Footprints
              </h2>

              <ResponsiveContainer width="100%" height={400}>
                <BarChart
                  data={undergroundMiningData}
                  margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
                >
                  <defs>
                    <linearGradient id="gradYesterdayUnderground" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f97316" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#7c2d12" stopOpacity={0.9} />
                    </linearGradient>
                    <linearGradient id="gradTodayUnderground" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#1e3a8a" stopOpacity={0.9} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="parameter" tick={{ fill: "#065f46", fontWeight: "600" }} />
                  <YAxis tick={{ fill: "#065f46" }} />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="yesterday"
                    fill="url(#gradYesterdayUnderground)"
                    name="Yesterday"
                    radius={[6, 6, 0, 0]}
                  >
                    <LabelList dataKey="yesterday" position="top" fill="url(#gradYesterdayUnderground)" fontWeight={700} fontSize={14} />
                  </Bar>
                  <Bar
                    dataKey="today"
                    fill="url(#gradTodayUnderground)"
                    name="Today"
                    radius={[6, 6, 0, 0]}
                  >
                    <LabelList dataKey="today" position="top" fill="url(#gradTodayUnderground)" fontWeight={700} fontSize={14} />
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
