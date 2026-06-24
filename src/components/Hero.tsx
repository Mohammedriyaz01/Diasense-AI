import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-900 via-cyan-800 to-emerald-700"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-400 rounded-full blur-[120px] opacity-20"></div>

      <div className="absolute bottom-20 right-20 w-72 h-72 bg-emerald-400 rounded-full blur-[120px] opacity-20"></div>

      {/* Background Text */}
      <h1 className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 text-[150px] font-black text-white/5 select-none">
        DIASENSE AI
      </h1>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block bg-white/10 backdrop-blur-md text-white px-5 py-3 rounded-full border border-white/20">
              AI-Powered Healthcare Platform
            </div>

            <h2 className="mt-8 text-5xl lg:text-7xl font-extrabold leading-tight text-white">
              SMART
              <br />
              DIABETES
              <br />
              MONITORING
            </h2>

            <p className="mt-6 text-blue-100 text-lg lg:text-xl max-w-xl">
              AI-powered diabetes risk prediction,
              food analysis, retinal screening and
              personalized health monitoring using
              Machine Learning, Deep Learning and
              Generative AI technologies.
            </p>

            {/* Feature Tags */}
            <div className="flex flex-wrap gap-3 mt-6">
              <span className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-sm">
                🩸 Diabetes Prediction
              </span>

              <span className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-sm">
                🍛 Food Analysis
              </span>

              <span className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-sm">
                👁 Retina Screening
              </span>

              <span className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-sm">
                📄 Health Reports
              </span>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-10">
              <a href="#assessment">
                <button className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold shadow-xl hover:scale-105 transition-all">
                  Start Assessment
                </button>
              </a>

              <a href="#retina">
                <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full hover:bg-white/20 transition-all">
                  Retina Screening
                </button>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12">
              <div>
                <h3 className="text-3xl lg:text-4xl font-bold text-white">
                  95%
                </h3>

                <p className="text-blue-100 text-sm lg:text-base">
                  Prediction Accuracy
                </p>
              </div>

              <div>
                <h3 className="text-3xl lg:text-4xl font-bold text-white">
                  AI
                </h3>

                <p className="text-blue-100 text-sm lg:text-base">
                  Food Analysis
                </p>
              </div>

              <div>
                <h3 className="text-3xl lg:text-4xl font-bold text-white">
                  Cloud
                </h3>

                <p className="text-blue-100 text-sm lg:text-base">
                  PostgreSQL DB
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative flex justify-center"
          >
            <div className="w-[320px] h-[320px] lg:w-[500px] lg:h-[500px] rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-2xl">

              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2"
                alt="doctor"
                className="w-[260px] h-[260px] lg:w-[420px] lg:h-[420px] object-cover rounded-full"
              />

            </div>

            {/* Floating Card 1 */}
            <div className="absolute top-6 right-0 lg:right-4 bg-white p-4 rounded-2xl shadow-xl">
              <h3 className="font-bold text-3xl text-blue-600">
                95%
              </h3>

              <p className="text-slate-600 text-sm">
                AI Accuracy
              </p>
            </div>

            {/* Floating Card 2 */}
            <div className="absolute bottom-6 left-0 lg:left-4 bg-white p-4 rounded-2xl shadow-xl">
              <h3 className="font-bold text-lg">
                Health Report
              </h3>

              <p className="text-green-600 font-semibold">
                PDF Generated
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;