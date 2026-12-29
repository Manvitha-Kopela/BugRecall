import LandingNavbar from "../components/landing/LandingNavbar";
import HeroSection from "../components/landing/HeroSection";
import HowItWorksSection from "../components/landing/HowItWorksSection";
import MemoryPreviewSection from "../components/landing/MemoryPreviewSection";
import RecallEngineSection from "../components/landing/RecallEngineSection";
import FeaturesSection from "../components/landing/FeaturesSection";
import ProductShowcaseSection from "../components/landing/ProductShowcaseSection";
import LearningSection from "../components/landing/LearningSection";
import FinalCTASection from "../components/landing/FinalCTASection";
import LandingFooter from "../components/landing/LandingFooter";

export default function LandingPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0D0F12",
        color: "#F4F7FA",
        display: "flex",
        flexDirection: "column",
        overflowX: "hidden",
      }}
    >
      <LandingNavbar />
      <main style={{ flex: 1 }}>
        <HeroSection />
        <HowItWorksSection />
        <MemoryPreviewSection />
        <RecallEngineSection />
        <FeaturesSection />
        <ProductShowcaseSection />
        <LearningSection />
        <FinalCTASection />
      </main>
      <LandingFooter />
    </div>
  );
}
