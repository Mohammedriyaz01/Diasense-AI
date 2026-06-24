import { useEffect, useState } from "react";
import api from "../services/api";

interface HistoryItem {
  id: number;
  age: number;
  bmi: number;
  glucose: number;
  risk: string;
  probability: number;
}

const History = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async (): Promise<void> => {
    try {
      const userId = localStorage.getItem("user_id");

      if (!userId) {
        console.log("No user_id found");
        setLoading(false);
        return;
      }

      const response = await api.get<HistoryItem[]>(
        `/api/history/${userId}`
      );

      setHistory(response.data);
      console.log("History Data:", response.data);
    } catch (error) {
      console.error("History Error:", error);
    } finally {
      setLoading(false);
    }
  };

 return (
  <section
    id="history"
    className="py-24 px-8 bg-slate-50"
  >
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl p-10">

        <h2 className="text-4xl font-bold mb-8">
          Assessment History
        </h2>

        {loading ? (
          <p className="text-center text-slate-500">
            Loading History...
          </p>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>
                <tr className="border-b">
                  <th className="text-left py-4">ID</th>
                  <th className="text-left py-4">Age</th>
                  <th className="text-left py-4">BMI</th>
                  <th className="text-left py-4">Glucose</th>
                  <th className="text-left py-4">Risk</th>
                  <th className="text-left py-4">Probability</th>
                </tr>
              </thead>

              <tbody>

                {history.length > 0 ? (
                  history.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b hover:bg-slate-50"
                    >
                      <td className="py-4">{item.id}</td>
                      <td className="py-4">{item.age}</td>
                      <td className="py-4">{item.bmi}</td>
                      <td className="py-4">{item.glucose}</td>

                      <td className="py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            item.risk === "High"
                              ? "bg-red-100 text-red-600"
                              : item.risk === "Medium"
                              ? "bg-yellow-100 text-yellow-600"
                              : "bg-green-100 text-green-600"
                          }`}
                        >
                          {item.risk}
                        </span>
                      </td>

                      <td className="py-4">
                        {item.probability}%
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="text-center py-8 text-slate-500"
                    >
                      No Assessment History Found
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>
        )}

      </div>
    </section>
  );
};

export default History;