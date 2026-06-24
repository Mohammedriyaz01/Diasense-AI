import { useState } from "react";
import api from "../services/api";

interface SimulationResult {
  current_risk: number;
  future_risk: number;
  improvement: number;
}

const DigitalTwin = () => {
  const [currentRisk, setCurrentRisk] = useState(61);
  const [walking, setWalking] = useState(false);
  const [weightLoss, setWeightLoss] = useState(0);
  const [betterSleep, setBetterSleep] = useState(false);

  const [result, setResult] =
    useState<SimulationResult | null>(null);

  const [loading, setLoading] = useState(false);

  const handleSimulate = async () => {
    try {
      setLoading(true);

      const response = await api.post(
        "/api/twin/simulate",
        {
          current_risk: currentRisk,
          walking,
          weight_loss: weightLoss,
          better_sleep: betterSleep,
        }
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Simulation Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 px-8 bg-gradient-to-b from-slate-50 to-blue-50">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">

          <span className="px-4 py-2 rounded-full bg-purple-100 text-purple-600 font-medium">
            Digital Twin AI
          </span>

          <h2 className="text-5xl font-extrabold mt-6">
            Future Health Simulator
          </h2>

          <p className="mt-4 text-slate-500 text-lg">
            Simulate lifestyle improvements and
            visualize future diabetes risk reduction.
          </p>

        </div>

        <div className="bg-white rounded-[40px] shadow-2xl border border-slate-100 p-10">

          <div className="grid lg:grid-cols-2 gap-12">

            <div className="space-y-8">

              <div>
                <label className="block mb-2 font-semibold">
                  Current Diabetes Risk (%)
                </label>

                <input
                  type="number"
                  value={currentRisk}
                  onChange={(e) =>
                    setCurrentRisk(Number(e.target.value))
                  }
                  className="w-full border border-slate-300 p-4 rounded-xl"
                />
              </div>

              <div className="flex items-center gap-4 bg-green-50 p-4 rounded-2xl">
                <input
                  type="checkbox"
                  checked={walking}
                  onChange={() =>
                    setWalking(!walking)
                  }
                />

                <label className="font-medium">
                  🚶 Daily 30 Minutes Walking
                </label>
              </div>

              <div>

                <label className="block mb-3 font-semibold">
                  Weight Loss Goal
                </label>

                <input
                  type="range"
                  min="0"
                  max="15"
                  value={weightLoss}
                  onChange={(e) =>
                    setWeightLoss(
                      Number(e.target.value)
                    )
                  }
                  className="w-full"
                />

                <div className="mt-3 text-blue-600 font-bold text-xl">
                  {weightLoss} kg
                </div>

              </div>

              <div className="flex items-center gap-4 bg-blue-50 p-4 rounded-2xl">
                <input
                  type="checkbox"
                  checked={betterSleep}
                  onChange={() =>
                    setBetterSleep(!betterSleep)
                  }
                />

                <label className="font-medium">
                  😴 Better Sleep Schedule
                </label>
              </div>

              <button
                onClick={handleSimulate}
                disabled={loading}
                className="
                  w-full
                  bg-purple-600
                  hover:bg-purple-700
                  text-white
                  py-4
                  rounded-2xl
                  font-semibold
                  transition
                "
              >
                {loading
                  ? "Simulating..."
                  : "Run AI Simulation"}
              </button>

            </div>

            <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl text-white p-8">

              <h3 className="text-3xl font-bold">
                AI Lifestyle Impact
              </h3>

              <p className="mt-4 text-purple-100">
                The Digital Twin engine predicts how
                lifestyle improvements influence future
                diabetes risk and long-term health.
              </p>

              <div className="mt-10 space-y-6">

                <div>
                  <div className="flex justify-between">
                    <span>Physical Activity</span>
                    <span>+70%</span>
                  </div>

                  <div className="w-full bg-white/20 rounded-full h-3 mt-2">
                    <div className="bg-white h-3 rounded-full w-[70%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between">
                    <span>Weight Management</span>
                    <span>+82%</span>
                  </div>

                  <div className="w-full bg-white/20 rounded-full h-3 mt-2">
                    <div className="bg-white h-3 rounded-full w-[82%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between">
                    <span>Sleep Quality</span>
                    <span>+60%</span>
                  </div>

                  <div className="w-full bg-white/20 rounded-full h-3 mt-2">
                    <div className="bg-white h-3 rounded-full w-[60%]" />
                  </div>
                </div>

              </div>

            </div>

          </div>

          {result && (

            <div className="grid md:grid-cols-3 gap-6 mt-12">

              <div className="bg-slate-100 rounded-3xl p-8 text-center">

                <h3 className="text-lg font-medium">
                  Current Risk
                </h3>

                <p className="text-5xl font-black mt-4">
                  {result.current_risk}%
                </p>

              </div>

              <div className="bg-green-100 rounded-3xl p-8 text-center">

                <h3 className="text-lg font-medium">
                  Future Risk
                </h3>

                <p className="text-5xl font-black text-green-600 mt-4">
                  {result.future_risk}%
                </p>

              </div>

              <div className="bg-blue-100 rounded-3xl p-8 text-center">

                <h3 className="text-lg font-medium">
                  Improvement
                </h3>

                <p className="text-5xl font-black text-blue-600 mt-4">
                  {result.improvement}%
                </p>

              </div>

            </div>

          )}

        </div>

      </div>
    </section>
  );
};

export default DigitalTwin;