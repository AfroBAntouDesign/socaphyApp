import WelcomeSection from "./components/HomeSection/WelcomeSection";
import AboutSection from "./components/HomeSection/AboutSection";
import MissionSection from "./components/HomeSection/MissionSection";
import ClinicsSection from "./components/HomeSection/ClinicsSection";
import LearnSection from "./components/HomeSection/LearnSection";
import ContactSection from "./components/HomeSection/ContactSection";
import FooterSection from "./components/HomeSection/FooterSection";

export default function HomePage() {
  return (
    <div className="bg-gray-50">
      <WelcomeSection />
      <AboutSection />
      <MissionSection />
      <ClinicsSection />
      <LearnSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
}
