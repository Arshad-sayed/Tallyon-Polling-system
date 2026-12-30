import "./App.css";
import CallToAction from "./components/landing/CallToAction";
import CloudBackground from "./components/landing/CloudBackground";
import FAQ from "./components/landing/FAQ";
import Footer from "./components/landing/Footer";
import { GardenButterfliesBackground } from "./components/landing/GardenButterfliesBackground";
import Hero from "./components/landing/Hero";

function App() {
  return (
    <main>
      <Hero />
      <div className="relative flow-root">
        <CloudBackground />
        <CallToAction className="absolute inset-0 mt-5" />
      </div>
      <FAQ />
      <Footer />
      <section
        aria-hidden="true"
        className="relative mt-[30px] h-[240px] w-full overflow-hidden bg-white sm:h-[260px] lg:h-[280px]"
      >
        <GardenButterfliesBackground theme="light" />
      </section>
    </main>
  );
}

export default App;
