import { useEffect, useState } from "react";
import api from "../services/api";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const RiskTrend = () => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    loadTrend();
  }, []);

  const loadTrend = async () => {
    try {
      const userId = localStorage.getItem("user_id");

      if (!userId) return;

      const response = await api.get(
        `/api/risk-trend/${userId}`
      );

      console.log("Risk Trend Data:", response.data);

      setData(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 mt-10">

      <h3 className="text-2xl font-bold mb-6">
        Risk Trend Analysis
      </h3>

      <div
        style={{
          width: "100%",
          height: "350px",
        }}
      >

        <LineChart
          width={800}
          height={300}
          data={data}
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
          />

        </LineChart>

      </div>

    </div>
  );
};

export default RiskTrend;