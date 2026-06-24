import { useState } from "react";
import api from "../services/api";

const RiskAssessment = () => {
  const [formData, setFormData] = useState({
    age: "",
    bmi: "",
    glucose: "",
    bloodPressure: "",
  });

  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const response = await api.post(
        "/api/diabetes/predict",
        {
          user_id: Number(
            localStorage.getItem("user_id")
          ),

          pregnancies: 2,
          glucose: Number(formData.glucose),
          bloodPressure: Number(formData.bloodPressure),
          skinThickness: 20,
          insulin: 85,
          bmi: Number(formData.bmi),
          dpf: 0.5,
          age: Number(formData.age),
        }
      );

      setResult(response.data);
    } catch (error) {
      console.error("Prediction Error:", error);
      alert("Failed to get prediction");
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = () => {
    const userId = localStorage.getItem("user_id");

    if (!userId) {
      alert("User not found");
      return;
    }

    window.open(
      `http://127.0.0.1:8000/api/report/${userId}`,
      "_blank"
    );
  };
  return (
    <section className="py-24 px-8 bg-slate-50">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-3xl p-10">

        <h2 className="text-4xl font-bold mb-2">
          Diabetes Risk Assessment
        </h2>

        <p className="text-slate-500 mb-8">
          Enter your health information and get an AI-powered diabetes risk prediction.
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            className="border border-slate-300 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            name="bmi"
            placeholder="BMI"
            value={formData.bmi}
            onChange={handleChange}
            className="border border-slate-300 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            name="glucose"
            placeholder="Glucose"
            value={formData.glucose}
            onChange={handleChange}
            className="border border-slate-300 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            name="bloodPressure"
            placeholder="Blood Pressure"
            value={formData.bloodPressure}
            onChange={handleChange}
            className="border border-slate-300 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl transition-all font-semibold"
        >
          {loading ? "Predicting..." : "Predict Risk"}
        </button>

        {result && (
          <div className="mt-8 bg-gradient-to-br from-white to-blue-50 shadow-2xl rounded-3xl p-8 border border-blue-100">

            <h2 className="text-3xl font-bold text-slate-800">
              Risk Assessment Result
            </h2>

            <div className="mt-6 space-y-5">

              <div className="flex justify-between items-center">
                <span className="text-lg text-slate-600">
                  Risk Level
                </span>

                <span
                  className={`px-4 py-2 rounded-full font-semibold ${result.risk === "High"
                    ? "bg-red-100 text-red-600"
                    : result.risk === "Medium"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-green-100 text-green-600"
                    }`}
                >
                  {result.risk}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-lg text-slate-600">
                  Probability
                </span>

                <span className="font-extrabold text-4xl text-blue-600">
                  {result.probability}%
                </span>
              </div>

              {result.prediction !== undefined && (
                <div className="flex justify-between items-center">
                  <span className="text-lg text-slate-600">
                    Prediction
                  </span>

                  <span className="font-semibold">
                    {result.prediction === 1
                      ? "Diabetes Detected"
                      : "No Diabetes Detected"}
                  </span>
                </div>
              )}

              {result.factors && (
                <div className="mt-6 border-t pt-6">

                  <h3 className="text-xl font-bold mb-4">
                    Main Risk Factors
                  </h3>

                  <div className="space-y-3">

                    <div className="flex justify-between">
                      <span>🩸 Glucose</span>
                      <span className="font-semibold text-red-500">
                        +{result.factors.Glucose}%
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>⚖ BMI</span>
                      <span className="font-semibold text-orange-500">
                        +{result.factors.BMI}%
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>👤 Age</span>
                      <span className="font-semibold text-blue-500">
                        +{result.factors.Age}%
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>❤️ Blood Pressure</span>
                      <span className="font-semibold text-pink-500">
                        +{result.factors["Blood Pressure"]}%
                      </span>
                    </div>

                  </div>

                </div>
              )}

              <button
                onClick={downloadReport}
                className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl transition-all font-semibold"
              >
                📄 Download Health Report
              </button>

              <div className="pt-4 border-t">
                <p className="text-slate-500">
                  AI-powered diabetes assessment completed successfully.
                </p>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
};

export default RiskAssessment;