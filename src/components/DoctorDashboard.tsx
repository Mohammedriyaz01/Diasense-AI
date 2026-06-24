import { useEffect, useState } from "react";
import api from "../services/api";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

interface DashboardStats {
  total_assessments: number;
  high_risk_cases: number;
  average_probability: number;
}

const DoctorDashboard = () => {
  const [stats, setStats] = useState<DashboardStats>({
    total_assessments: 0,
    high_risk_cases: 0,
    average_probability: 0,
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get("/api/dashboard");
      setStats(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const dashboardCards = [
    {
      title: "Total Assessments",
      value: stats.total_assessments,
      icon: "📋",
    },
    {
      title: "High Risk Patients",
      value: stats.high_risk_cases,
      icon: "⚠️",
    },
    {
      title: "Average Risk Score",
      value: `${stats.average_probability}%`,
      icon: "📊",
    },
    {
      title: "Database Records",
      value: stats.total_assessments,
      icon: "💾",
    },
  ];

  const pieData = [
    {
      name: "High Risk",
      value: stats.high_risk_cases,
    },
    {
      name: "Other Cases",
      value: Math.max(
        stats.total_assessments - stats.high_risk_cases,
        0
      ),
    },
  ];

  const trendData = [
    { day: "Mon", value: 20 },
    { day: "Tue", value: 35 },
    { day: "Wed", value: 28 },
    { day: "Thu", value: 48 },
    { day: "Fri", value: 40 },
    { day: "Sat", value: 60 },
    { day: "Sun", value: 52 },
  ];

  const COLORS = ["#ef4444", "#22c55e"];

  return (
    <section className="py-24 px-8 bg-gradient-to-b from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-extrabold mb-12 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
          Doctor Dashboard
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {dashboardCards.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-blue-50 rounded-3xl p-6 shadow-2xl border border-blue-100 hover:scale-105 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-slate-500 font-medium">
                {item.title}
              </h3>

              <p className="text-5xl font-extrabold mt-3 text-slate-800">
                {item.value}
              </p>
            </div>
          ))}

        </div>

        <div className="mt-12 bg-white rounded-3xl shadow-2xl border border-slate-100 p-8">

          <h3 className="text-3xl font-bold mb-6">
            System Overview
          </h3>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-green-50 rounded-2xl p-6">
              <h4 className="font-bold text-green-600 text-xl">
                Active Monitoring
              </h4>

              <p className="text-slate-600 mt-2">
                AI continuously monitors diabetes risk assessments.
              </p>
            </div>

            <div className="bg-blue-50 rounded-2xl p-6">
              <h4 className="font-bold text-blue-600 text-xl">
                Prediction Engine
              </h4>

              <p className="text-slate-600 mt-2">
                Machine Learning model provides accurate risk prediction.
              </p>
            </div>

            <div className="bg-purple-50 rounded-2xl p-6">
              <h4 className="font-bold text-purple-600 text-xl">
                Health Analytics
              </h4>

              <p className="text-slate-600 mt-2">
                Dashboard insights generated from real patient assessments.
              </p>
            </div>

          </div>

        </div>

        <div className="grid lg:grid-cols-2 gap-8 mt-12">

          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">
              Risk Distribution
            </h3>

            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {pieData.map((_, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">
              Assessment Trend
            </h3>

            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#2563eb"
                    strokeWidth={4}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default DoctorDashboard;