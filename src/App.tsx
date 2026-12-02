import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { EngagementsSection } from './components/EngagementsSection';
import { AboutSection } from './components/AboutSection';
import { AppointmentSection } from './components/AppointmentSection';
import { Footer } from './components/Footer';
import type { CareTypeOption } from './data/nursingData';

export default function App() {
  const [selectedCareType, setSelectedCareType] = useState<CareTypeOption>(
    'Changement de pansement'
  );
  const [careSelectionStamp, setCareSelectionStamp] = useState(0);

  const handleSelectCareFromCard = useCallback((careType: CareTypeOption) => {
    setSelectedCareType(careType);
    setCareSelectionStamp((prev) => prev + 1);

    const formSection = document.getElementById('rendez-vous');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1E293B]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <ServicesSection
          selectedCareType={selectedCareType}
          onSelectCare={handleSelectCareFromCard}
        />
        <EngagementsSection />
        <AboutSection />
        <AppointmentSection
          selectedCareType={selectedCareType}
          careSelectionStamp={careSelectionStamp}
          onCareTypeChange={setSelectedCareType}
        />
      </main>

      <Footer />
    </div>
  );
}
