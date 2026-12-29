import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PillarCard } from './components/PillarCard';
import { AboutSection } from './components/AboutSection';
import { StatsBand } from './components/StatsBand';
import { InnovationSection } from './components/InnovationSection';
import { CareersSection } from './components/CareersSection';
import { SocialCommitmentSection } from './components/SocialCommitmentSection';
import { LeadershipSection } from './components/LeadershipSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CareersModal, DonateModal } from './components/Modals';
import { MrPortal } from './components/mr/MrPortal';

const isMrHash = () =>
  typeof window !== 'undefined' &&
  (window.location.hash === '#/mr' || window.location.hash === '#mr');

/**
 * RIKO Labs and Research Private Limited — Public Customer Panel & MR Portal
 */
export default function App() {
  const [mrPortalOpen, setMrPortalOpen] = useState(isMrHash);
  const [donateModalOpen, setDonateModalOpen] = useState(false);
  const [careersModalOpen, setCareersModalOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setMrPortalOpen(isMrHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openMrPortal = () => {
    window.location.hash = '#/mr';
    setMrPortalOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeMrPortal = () => {
    if (isMrHash()) {
      window.location.hash = '#top';
    }
    setMrPortalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (mrPortalOpen) {
    return <MrPortal onBackToSite={closeMrPortal} />;
  }

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar onOpenMrLogin={openMrPortal} />

      <main id="main-content">
        <HeroSection />
        <PillarCard />
        <AboutSection />
        <StatsBand />
        <InnovationSection />
        <CareersSection onOpenCareers={() => setCareersModalOpen(true)} />
        <SocialCommitmentSection onOpenDonate={() => setDonateModalOpen(true)} />
        <LeadershipSection />
        <ContactSection />
      </main>

      <Footer onOpenMrLogin={openMrPortal} />

      {donateModalOpen && <DonateModal onClose={() => setDonateModalOpen(false)} />}
      {careersModalOpen && <CareersModal onClose={() => setCareersModalOpen(false)} />}
    </div>
  );
}
