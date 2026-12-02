import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { GovernanceSection } from './components/GovernanceSection';
import { ProgramsSection } from './components/ProgramsSection';
import { ImpactSection } from './components/ImpactSection';
import { GallerySection } from './components/GallerySection';
import { DocumentsSection } from './components/DocumentsSection';
import { DonatePartnerSection } from './components/DonatePartnerSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DocumentModal } from './components/DocumentModal';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [donateModalOpen, setDonateModalOpen] = useState<boolean>(false);

  // Document modal state
  const [docModalState, setDocModalState] = useState<{
    isOpen: boolean;
    title: string;
    path: string;
    description: string;
  }>({
    isOpen: false,
    title: '',
    path: '',
    description: ''
  });

  const handleOpenDocModal = (title: string, path: string, description: string) => {
    setDocModalState({
      isOpen: true,
      title,
      path,
      description
    });
  };

  const handleCloseDocModal = () => {
    setDocModalState(prev => ({ ...prev, isOpen: false }));
  };

  const handleExplorePrograms = () => {
    setActiveSection('programs');
    const el = document.getElementById('programs');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 selection:bg-emerald-800 selection:text-amber-300">
      {/* Navigation */}
      <Navbar
        onOpenDonate={() => setDonateModalOpen(true)}
        onOpenDocModal={handleOpenDocModal}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Hero Section */}
      <Hero
        onOpenDonate={() => setDonateModalOpen(true)}
        onExplorePrograms={handleExplorePrograms}
        onOpenDocModal={handleOpenDocModal}
      />

      {/* About Us */}
      <AboutSection onOpenDocModal={handleOpenDocModal} />

      {/* Governance & Structure */}
      <GovernanceSection onOpenDocModal={handleOpenDocModal} />

      {/* Core Programs */}
      <ProgramsSection onOpenDonate={() => setDonateModalOpen(true)} />

      {/* Impact & Success Stories */}
      <ImpactSection onOpenDocModal={handleOpenDocModal} />

      {/* Photo Gallery */}
      <GallerySection />

      {/* Official Documents */}
      <DocumentsSection onOpenDocModal={handleOpenDocModal} />

      {/* Partner & Donate Portal */}
      <DonatePartnerSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer
        onOpenDonate={() => setDonateModalOpen(true)}
        onOpenDocModal={handleOpenDocModal}
        setActiveSection={setActiveSection}
      />

      {/* PDF Document Viewer Modal */}
      <DocumentModal
        isOpen={docModalState.isOpen}
        onClose={handleCloseDocModal}
        docTitle={docModalState.title}
        docPath={docModalState.path}
        docDescription={docModalState.description}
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
