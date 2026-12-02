import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { GovernanceSection } from './components/GovernanceSection';
import { ProgramsSection } from './components/ProgramsSection';
import { ImpactSection } from './components/ImpactSection';
import { GallerySection } from './components/GallerySection';
import { DonatePartnerSection } from './components/DonatePartnerSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [donateModalOpen, setDonateModalOpen] = useState<boolean>(false);

  const handleExplorePrograms = () => {
    setActiveSection('programs');
    const el = document.getElementById('programs');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white font-sans text-stone-900 selection:bg-emerald-800 selection:text-amber-300">
      {/* Navigation */}
      <Navbar
        onOpenDonate={() => setDonateModalOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Hero Section */}
      <Hero
        onOpenDonate={() => setDonateModalOpen(true)}
        onExplorePrograms={handleExplorePrograms}
      />

      {/* About Us */}
      <AboutSection />

      {/* Governance & Structure */}
      <GovernanceSection />

      {/* Core Programs */}
      <ProgramsSection onOpenDonate={() => setDonateModalOpen(true)} />

      {/* Impact & Success Stories */}
      <ImpactSection />

      {/* Photo Gallery */}
      <GallerySection />

      {/* Partner & Donate Portal */}
      <DonatePartnerSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer
        onOpenDonate={() => setDonateModalOpen(true)}
        setActiveSection={setActiveSection}
      />

      {/* Donate Modal */}
      {donateModalOpen && (
        <DonatePartnerSection
          isOpenModal={donateModalOpen}
          onCloseModal={() => setDonateModalOpen(false)}
        />
      )}
    </div>
  );
}
