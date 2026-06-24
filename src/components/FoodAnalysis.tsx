import { useState } from "react";
import { motion } from "framer-motion";
import api from "../services/api";

interface FoodResult {
  food: string;
  calories: number;
  glycemic: string;
  alternative: string;
  confidence: number;
}

const FoodAnalysis = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const [result, setResult] =
    useState<FoodResult | null>(null);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFile =
      e.target.files?.[0];

    if (selectedFile) {
      setFile(selectedFile);

      setPreview(
        URL.createObjectURL(selectedFile)
      );

      setResult(null);
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      alert("Please select a food image");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      const userId =
        localStorage.getItem("user_id");

      formData.append(
        "user_id",
        userId || "1"
      );

      formData.append("file", file);

      const response = await api.post(
        "/api/food/analyze",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      console.log(
        "Food Result:",
        response.data
      );

      setResult(response.data);

    } catch (error) {

      console.error(error);

      alert(
        "Food analysis failed"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <section
      id="food"
      className="py-24 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="inline-block px-5 py-2 rounded-full bg-orange-100 text-orange-600 font-semibold">
            AI Nutrition Assistant
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-extrabold text-slate-900">
            Smart Food Analysis
          </h2>

          <p className="mt-4 text-slate-500 text-lg max-w-3xl mx-auto">
            Upload food images and receive calorie estimates,
            glycemic impact analysis, nutritional breakdown
            and healthier dietary recommendations.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* Upload */}

          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
            className="
              bg-white
              rounded-3xl
              p-8
              shadow-xl
              border
              border-slate-100
            "
          >

            <div
              className="
                border-2
                border-dashed
                border-slate-300
                rounded-3xl
                min-h-[350px]
                flex
                flex-col
                items-center
                justify-center
                bg-slate-50
                p-6
              "
            >

              <div className="text-7xl">
                📸
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Upload Food Image
              </h3>

              <p className="mt-2 text-slate-500">
                PNG, JPG or JPEG
              </p>

              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="mt-6"
              />

              {preview && (
                <img
                  src={preview}
                  alt="Food Preview"
                  className="
                    mt-6
                    h-64
                    rounded-3xl
                    shadow-lg
                    object-cover
                  "
                />
              )}

              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="
                  mt-6
                  bg-orange-500
                  hover:bg-orange-600
                  text-white
                  px-8
                  py-3
                  rounded-full
                  transition
                  font-semibold
                "
              >
                {loading
                  ? "Analyzing..."
                  : "Analyze Food"}
              </button>

            </div>

          </motion.div>

          {/* Results */}

          <div className="grid gap-5">

            {result ? (
              <>
                <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100">

                  <h3 className="font-bold text-xl">
                    Food Detected
                  </h3>

                  <p className="mt-3 text-lg text-slate-700">
                    {result.food}
                  </p>

                </div>

                <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100">

                  <h3 className="font-bold text-xl">
                    Estimated Calories
                  </h3>

                  <p className="mt-3 text-orange-500 text-4xl font-black">
                    {result.calories} kcal
                  </p>

                </div>

                <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100">

                  <h3 className="font-bold text-xl">
                    Glycemic Impact
                  </h3>

                  <p className="mt-3 text-red-500 font-semibold text-lg">
                    {result.glycemic}
                  </p>

                </div>

                <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100">

                  <h3 className="font-bold text-xl">
                    Healthy Alternative
                  </h3>

                  <p className="mt-3 text-green-600 font-semibold text-lg">
                    {result.alternative}
                  </p>

                </div>

                <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100">

                  <h3 className="font-bold text-xl">
                    Confidence
                  </h3>

                  <p className="mt-3 text-blue-600 text-4xl font-black">
                    {result.confidence}%
                  </p>

                </div>

                <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-6 rounded-3xl shadow-xl">

                  <h3 className="font-bold text-xl">
                    AI Recommendation
                  </h3>

                  <p className="mt-3 leading-relaxed">
                    Reduce portion size and combine
                    with vegetables to reduce glucose
                    spikes and improve dietary balance.
                  </p>

                </div>
              </>
            ) : (
              <div className="bg-white p-10 rounded-3xl shadow-lg border border-slate-100 text-center text-slate-500">
                Upload a food image to see AI analysis
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};

export default FoodAnalysis;