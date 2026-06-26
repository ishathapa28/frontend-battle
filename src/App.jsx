import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WorkflowBuilder from "./components/WorkflowBuilder";
import PerformanceDashboard from "./components/PerformanceDashboard";
import BentoAccordion from "./components/BentoAccordion";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <WorkflowBuilder />
        <PerformanceDashboard />
        <BentoAccordion />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}