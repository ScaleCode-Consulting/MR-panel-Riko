import React, { useState } from 'react';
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
import { CareersModal, DonateModal, MrLoginModal } from './components/Modals';

/**
 * RIKO Labs and Research Private Limited — Public Customer Panel
 *
 * Page Structure (11 anchored sections):
 *  1. Sticky Header (Navbar)
 *  2. Hero Section
 *  3. Floating Pillar Card (overlapping hero bottom)
 *  4. About / The RIKO Story
 *  5. Dark Rounded Impact Stats Band
 *  6. Innovation
 *  7. Careers
 *  8. Social Commitment & Donate (NEXT GEN CARE FOUNDATION)
 *  9. Leadership (Dr. Rittik Paul & Koushik Paul)
 * 10. Contact
 * 11. Footer
 */
export default function App() {
  const [mrModalOpen, setMrModalOpen] = useState(false);
  const [donateModalOpen, setDonateModalOpen] = useState(false);
  const [careersModalOpen, setCareersModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#5B6B80]">
      {/* Skip-to-content accessibility link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#0B3A75] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* 1. Sticky Header */}
      <Navbar onOpenMrLogin={() => setMrModalOpen(true)} />

      {/* Main Content */}
      <main id="main-content">
        {/* 2. Hero */}
        <HeroSection />

        {/* 3. Floating Pillar Card */}
        <PillarCard />

        {/* 4. About / Story */}
        <AboutSection />

        {/* 5. Stats Band */}
        <StatsBand />

        {/* 6. Innovation */}
        <InnovationSection />

        {/* 7. Careers */}
        <CareersSection onOpenCareers={() => setCareersModalOpen(true)} />

        {/* 8. Social Commitment & Donate */}
        <SocialCommitmentSection onOpenDonate={() => setDonateModalOpen(true)} />

        {/* 9. Leadership */}
        <LeadershipSection />

        {/* 10. Contact */}
        <ContactSection />
      </main>

      {/* 11. Footer */}
      <Footer onOpenMrLogin={() => setMrModalOpen(true)} />

      {/* Lightweight Interactive Modals */}
      {mrModalOpen && <MrLoginModal onClose={() => setMrModalOpen(false)} />}
      {donateModalOpen && <DonateModal onClose={() => setDonateModalOpen(false)} />}
      {careersModalOpen && <CareersModal onClose={() => setCareersModalOpen(false)} />}
    </div>
  );
}
