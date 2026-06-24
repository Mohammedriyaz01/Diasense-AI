import { motion } from "framer-motion";
import {
  Activity,
  Eye,
  Apple,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "Diabetes Risk Prediction",
    icon: <Activity size={36} />,
    description:
      "Advanced AI models analyze health parameters and predict diabetes risk with high accuracy.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Retinal Eye Screening",
    icon: <Eye size={36} />,
    description:
      "Detect diabetic retinopathy and retinal abnormalities using AI-powered image analysis.",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Smart Food Analysis",
    icon: <Apple size={36} />,
    description:
      "Understand nutritional impact, calories, and food recommendations for better health.",
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Digital Twin Simulation",
    icon: <BarChart3 size={36} />,
    description:
      "Visualize future health outcomes and simulate lifestyle changes with Digital Twin AI.",
    color: "from-orange-500 to-red-500",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="py-24 bg-gradient-to-b from-white to-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="inline-block px-5 py-2 rounded-full bg-blue-100 text-blue-600 font-semibold">
            AI Powered Healthcare
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-extrabold text-slate-900">
            Intelligent Health Modules
          </h2>

          <p className="mt-4 text-slate-500 text-lg max-w-3xl mx-auto">
            Experience next-generation healthcare powered by
            Artificial Intelligence, Predictive Analytics,
            and Digital Twin Technology.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -8,
              }}
              transition={{
                duration: 0.25,
              }}
              className="
                bg-white
                rounded-3xl
                shadow-lg
                border
                border-slate-100
                overflow-hidden
                hover:shadow-2xl
                transition-all
              "
            >

              <div
                className={`h-2 bg-gradient-to-r ${item.color}`}
              />

              <div className="p-8">

                <div
                  className={`
                    w-16 h-16
                    rounded-2xl
                    flex items-center justify-center
                    text-white
                    bg-gradient-to-r
                    ${item.color}
                    mb-6
                  `}
                >
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold text-slate-800 min-h-[60px]">
                  {item.title}
                </h3>

                <p className="mt-4 text-slate-500 leading-relaxed text-sm">
                  {item.description}
                </p>

                <button className="mt-6 text-blue-600 font-semibold hover:translate-x-1 transition-all">
                  Learn More →
                </button>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Features;