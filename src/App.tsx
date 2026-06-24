import "./App.css";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import DashboardPreview from "./components/DashboardPreview";
import RiskTrend from "./components/RiskTrend";
import RetinaSection from "./components/RetinaSection";
import FoodAnalysis from "./components/FoodAnalysis";
import FoodHistory from "./components/FoodHistory";
import RiskAssessment from "./components/RiskAssessment";
import RetinaUpload from "./components/RetinaUpload";
import History from "./components/History";
import DigitalTwin from "./components/DigitalTwin";

import Login from "./pages/Login";
import Register from "./pages/Register";

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <DashboardPreview />
      <RiskTrend />
      <RetinaSection />
      <FoodAnalysis />
      <FoodHistory />
      <RiskAssessment />
      <RetinaUpload />
      <History />
      <DigitalTwin />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />
    </Routes>
  );
}

export default App;