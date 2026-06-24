import { motion } from "framer-motion";

const RetinaSection = () => {
  return (
    <section
      id="retina"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >

            <div
              className="
                w-full
                max-w-[550px]
                h-[420px]
                rounded-[40px]
                bg-gradient-to-br
                from-blue-100
                via-cyan-50
                to-sky-200
                flex
                items-center
                justify-center
                shadow-2xl
              "
            >
              <div className="text-[120px] lg:text-[180px] animate-pulse">
                👁️
              </div>
            </div>

            {/* Card 1 */}

            <div
              className="
                absolute
                top-6
                right-4
                bg-white
                rounded-2xl
                shadow-xl
                px-5
                py-4
              "
            >
              <h4 className="font-semibold text-slate-700">
                AI Accuracy
              </h4>

              <p className="text-2xl font-bold text-blue-600">
                98.2%
              </p>
            </div>

            {/* Card 2 */}

            <div
              className="
                absolute
                bottom-6
                left-4
                bg-white
                rounded-2xl
                shadow-xl
                px-5
                py-4
              "
            >
              <p className="text-green-600 font-semibold">
                No DR Detected
              </p>

              <p className="text-xs text-slate-500">
                Retina appears healthy
              </p>
            </div>

          </motion.div>

          {/* Right Side */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <span className="inline-block px-5 py-2 rounded-full bg-green-100 text-green-700 font-semibold">
              Retina Screening
            </span>

            <h2 className="mt-6 text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">
              AI-Powered
              <br />
              Retinal Health
              <br />
              Analysis
            </h2>

            <p className="mt-6 text-slate-500 text-lg leading-relaxed">
              Upload retinal images and detect
              diabetic retinopathy stages using
              deep learning models with visual
              explanations and severity analysis.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-600">
                Deep Learning
              </span>

              <span className="px-4 py-2 rounded-full bg-purple-100 text-purple-600">
                CNN Based
              </span>

              <span className="px-4 py-2 rounded-full bg-green-100 text-green-600">
                Explainable AI
              </span>

            </div>

            <div className="mt-10 flex flex-wrap gap-4">

              <button
                className="
                  bg-blue-600
                  text-white
                  px-8
                  py-4
                  rounded-full
                  hover:bg-blue-700
                  transition
                "
              >
                Upload Retina Scan
              </button>

              <button
                className="
                  bg-slate-100
                  text-slate-700
                  px-8
                  py-4
                  rounded-full
                  hover:bg-slate-200
                  transition
                "
              >
                Learn More
              </button>

            </div>

            <div className="mt-10 grid grid-cols-2 gap-4">

              <div className="bg-slate-50 p-6 rounded-3xl">

                <h4 className="text-3xl font-bold">
                  125K+
                </h4>

                <p className="text-slate-500">
                  Retina Images
                </p>

              </div>

              <div className="bg-slate-50 p-6 rounded-3xl">

                <h4 className="text-3xl font-bold">
                  5+
                </h4>

                <p className="text-slate-500">
                  DR Stages
                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default RetinaSection;