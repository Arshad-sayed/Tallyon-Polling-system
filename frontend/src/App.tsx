import { useState } from "react";
import "./App.css";
import CoverDemo from "./components/cover-demo";
import CallToAction from "./components/landing/CallToAction";
import CloudBackground from "./components/landing/CloudBackground";
import FAQ from "./components/landing/FAQ";
import Footer from "./components/landing/Footer";
import { GardenButterfliesBackground } from "./components/landing/GardenButterfliesBackground";
import Hero from "./components/landing/Hero";
import Dashboard from "./components/admin-dashboard/Dashboard";

function App() {
  const [showDashboard, setShowDashboard] = useState(false);

  if (showDashboard) {
    return <Dashboard />;
  }

  return (
    <main>
      <Hero onCreatePoll={() => setShowDashboard(true)} />
      <div className="relative flow-root">
        <CloudBackground />
        <CallToAction className="absolute inset-0 mt-5" />
      </div>
      <FAQ />
      <Footer />
      <section
        id="cover-demo"
        aria-hidden="true"
        className="relative mt-[30px] h-[240px] w-full overflow-hidden bg-white sm:h-[260px] lg:h-[280px]"
      >
        <GardenButterfliesBackground theme="light" />
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4">
          <div className="pointer-events-auto w-full">
            <CoverDemo />
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
