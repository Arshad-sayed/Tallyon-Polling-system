import "./App.css";
import CallToAction from "./components/landing/CallToAction";
import CloudBackground from "./components/landing/CloudBackground";
import FAQ from "./components/landing/FAQ";
import Footer from "./components/landing/Footer";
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
    </main>
  );
}

export default App;
