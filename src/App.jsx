import { useEffect } from "react";
import Alpine from "alpinejs";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

const App = () => {
  useEffect(() => {
    // Initialize Alpine.js
    window.Alpine = Alpine;
    Alpine.start();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
};

export default App;
