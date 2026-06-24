import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../services/api";
import RiskTrend from "./RiskTrend";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const DashboardPreview = () => {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [forecast, setForecast] = useState({
    current_risk: 0,
    predicted_risk: 0,
    improvement: 0,
  });
  const [dashboard, setDashboard] = useState({
    total_assessments: 0,
    latest_risk: "Low",
    latest_probability: 0,
    health_score: 0,
  });

  const [trendData, setTrendData] = useState<any[]>([]);

  useEffect(() => {
    loadDashboard();
    loadTrend();
  }, []);

  const loadDashboard = async () => {
    try {
      const userId = localStorage.getItem("user_id");

      if (!userId) return;

      const response = await api.get(
        `/api/dashboard/${userId}`
      );

      setDashboard(response.data);

      const rec = await api.get(
        `/api/recommendation/${response.data.latest_probability}`
      );

      setRecommendations(rec.data.recommendations);

      const fc = await api.get(
        `/api/forecast/${response.data.latest_probability}`
      );

      setForecast(fc.data);
    } catch (error) {
      console.error("Dashboard Error:", error);
    }
  };

  const loadTrend = async () => {
    try {
      const userId = localStorage.getItem("user_id");

      if (!userId) return;

      const response = await api.get(
        `/api/risk-trend/${userId}`
      );

      setTrendData(response.data);

    } catch (error) {
      console.error("Trend Error:", error);
    }
  };

  const downloadReport = () => {
    const userId = localStorage.getItem("user_id");

    if (!userId) {
      alert("Please login first");
      return;
    }

    window.open(
      `http://127.0.0.1:8000/api/report/${userId}`,
      "_blank"
    );
  };

  return (
    <section
      id="dashboard"
      className="py-24 bg-gradient-to-b from-white to-sky-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="inline-block px-5 py-2 rounded-full bg-blue-100 text-blue-600 font-semibold">
            Smart Analytics Dashboard
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-extrabold text-slate-900">
            Intelligent Health Dashboard
          </h2>

          <p className="mt-4 text-slate-500 text-lg max-w-3xl mx-auto">
            Monitor diabetes risk, retinal screening results,
            lifestyle impact and AI-generated insights in one
            centralized healthcare dashboard.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="
            bg-white
            rounded-3xl
            shadow-2xl
            border
            border-slate-100
            p-6 md:p-10
          "
        >

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Risk Card */}
            <div className="bg-gradient-to-br from-blue-600 to-cyan-500 text-white p-8 rounded-3xl min-h-[320px] flex flex-col justify-between">

              <div>
                <p className="uppercase tracking-wider text-sm opacity-90">
                  Diabetes Risk
                </p>

                <h3 className="text-6xl font-black mt-4">
                  {dashboard.latest_probability}%
                </h3>

                <div
                  className={`mt-4 inline-block px-4 py-2 rounded-full ${dashboard.latest_risk === "High"
                      ? "bg-red-500"
                      : dashboard.latest_risk === "Medium"
                        ? "bg-yellow-500"
                        : "bg-green-500"
                    }`}
                >
                  {dashboard.latest_risk}
                </div>
              </div>

              <p className="text-blue-100">
                Based on glucose, BMI, age and blood pressure.
              </p>
            </div>

            {/* Retina */}
            <div className="bg-white border border-slate-100 rounded-3xl shadow-lg p-8 min-h-[320px] flex flex-col">

              <h3 className="font-bold text-xl">
                Retina Scan Analysis
              </h3>

              <div className="flex-1 flex items-center justify-center mt-6 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-100">
                <span className="text-7xl">👁️</span>
              </div>

              <p className="mt-6 text-green-600 font-semibold">
                No Diabetic Retinopathy Detected
              </p>

              <p className="text-slate-500 text-sm mt-2">
                Retina health status appears normal.
              </p>

            </div>

            {/* Lifestyle */}
            <div className="bg-white border border-slate-100 rounded-3xl shadow-lg p-8 min-h-[320px]">

              <h3 className="font-bold text-xl mb-8">
                Lifestyle Impact
              </h3>

              <div className="space-y-8">

                <div>
                  <div className="flex justify-between mb-2">
                    <span>Walking 30 min/day</span>
                    <span className="font-bold text-green-600">
                      +70%
                    </span>
                  </div>

                  <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full w-[70%] bg-green-500" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span>Sleep Quality</span>
                    <span className="font-bold text-blue-600">
                      +60%
                    </span>
                  </div>

                  <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full w-[60%] bg-blue-500" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span>Diet Control</span>
                    <span className="font-bold text-orange-600">
                      +82%
                    </span>
                  </div>

                  <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full w-[82%] bg-orange-500" />
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* Bottom Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

            <div className="bg-green-50 rounded-2xl p-8 text-center">
              <p className="font-semibold text-green-600">
                AI Prediction Accuracy
              </p>

              <h3 className="text-5xl font-black mt-3">
                95%
              </h3>
            </div>

            <div className="bg-blue-50 rounded-2xl p-8 text-center">
              <p className="font-semibold text-blue-600">
                Health Score
              </p>

              <h3 className="text-5xl font-black mt-3">
                {dashboard.health_score}
              </h3>
            </div>

            <div className="bg-purple-50 rounded-2xl p-8 text-center">
              <p className="font-semibold text-purple-600">
                Total Assessments
              </p>

              <h3 className="text-5xl font-black mt-3">
                {dashboard.total_assessments}
              </h3>
            </div>

          </div>

          {/* Risk Trend Chart */}
          <div className="mt-10 bg-white rounded-3xl shadow-lg p-8">

            <h3 className="text-2xl font-bold mb-6">
              Risk Trend Analysis
            </h3>

            <div className="overflow-x-auto">

              <LineChart
                width={800}
                height={300}
                data={trendData}
              >

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="id" />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="probability"
                  stroke="#2563eb"
                  strokeWidth={4}
                  dot={{ r: 6 }}
                />

              </LineChart>

            </div>

          </div>

          {/* 30-Day Risk Forecast */}
          <div className="mt-10 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-3xl p-8 shadow-lg">

            <h3 className="text-2xl font-bold mb-6">
              📈 30-Day Risk Forecast
            </h3>

            <div className="grid md:grid-cols-3 gap-6">

              <div className="bg-white p-6 rounded-2xl text-center">
                <p className="text-slate-500">
                  Current Risk
                </p>

                <h3 className="text-4xl font-black text-red-500">
                  {forecast.current_risk}%
                </h3>
              </div>

              <div className="bg-white p-6 rounded-2xl text-center">
                <p className="text-slate-500">
                  Predicted Risk
                </p>

                <h3 className="text-4xl font-black text-blue-500">
                  {forecast.predicted_risk}%
                </h3>
              </div>

              <div className="bg-white p-6 rounded-2xl text-center">
                <p className="text-slate-500">
                  Improvement
                </p>

                <h3 className="text-4xl font-black text-green-500">
                  -{forecast.improvement}%
                </h3>
              </div>

            </div>

          </div>

          {/* AI Recommendations */}
          <div className="mt-10 bg-white rounded-3xl shadow-lg p-8 border border-slate-100">

            <h3 className="text-2xl font-bold mb-5">
              🤖 AI Health Recommendations
            </h3>

            <div className="space-y-3">

              {recommendations.map((item, index) => (
                <div
                  key={index}
                  className="bg-green-50 p-4 rounded-xl"
                >
                  ✅ {item}
                </div>
              ))}

            </div>

          </div>

          {/* PDF Button */}
          <div className="text-center mt-10">

            <button
              onClick={downloadReport}
              className="
                bg-gradient-to-r
                from-green-500
                to-emerald-600
                text-white
                px-8
                py-4
                rounded-2xl
                font-semibold
                shadow-lg
                hover:scale-105
                transition-all
              "
            >
              📄 Generate Health Report
            </button>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default DashboardPreview;