import { useEffect, useState } from "react";
import Navigation from "./components/Navigation";
import PrivacyPolicy from "./PrivacyPolicy";

import {
  HeroSection,
  FeaturesGrid,
  VisionSection,
  ClubhouseSection,
  AmenitiesSection,
  FloorPlansSection,
  LocationSection,
  CTASection,
  Footer,
  AboutSection,
  MobileContactBar,
  ArchitectSection,
  SitePlanSection,
  PriceSection,
} from "./sections";

const App = () => {
  const [scrollY, setScrollY] = useState(0);
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (currentPath === "/privacy-policy") {
    return <PrivacyPolicy />;
  }

  return (
    <main className="bg-white pb-[68px] md:pb-0">
      <Navigation scrollY={scrollY} />

      <section>
        <HeroSection />
      </section>


      <section>
        <VisionSection />
      </section>

      <section>
        <ClubhouseSection />
      </section>

      <section>
        <AmenitiesSection />
      </section>

      <section>
        <ArchitectSection />
      </section>

      <section>
        <SitePlanSection />
      </section>

      <section>
        <FloorPlansSection />
      </section>

      <PriceSection />


      <section>
        <LocationSection />
      </section>

      <section>
        <AboutSection />
      </section>

      <section>
        <CTASection />
      </section>

      <section>
        <Footer />
      </section>

      <section>
        <MobileContactBar />
      </section>
    </main>
  );
};

export default App;
