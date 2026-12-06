/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CapabilitiesBento from './components/CapabilitiesBento';
import GuideAndDemoSection from './components/GuideAndDemoSection';
import InstallSection from './components/InstallSection';
import FaqSection from './components/FaqSection';
import ContactFooter from './components/ContactFooter';
import InstallModal from './components/InstallModal';

export default function App() {
  const [installModal, setInstallModal] = useState<{
    open: boolean;
    mode: 'store' | 'download';
  }>({
    open: false,
    mode: 'store',
  });

  const handleOpenInstall = (mode: 'store' | 'download' = 'store') => {
    setInstallModal({ open: true, mode });
  };

  const handleCloseInstall = () => {
    setInstallModal((prev) => ({ ...prev, open: false }));
  };

  return (
    <div className="min-h-screen bg-[#07090D] text-slate-100">
      <Navbar onOpenInstall={handleOpenInstall} />
      <main>
        <HeroSection onOpenInstall={handleOpenInstall} />
        <AboutSection />
        <CapabilitiesBento />
        <GuideAndDemoSection onOpenInstall={handleOpenInstall} />
        <InstallSection onOpenInstall={handleOpenInstall} />
        <FaqSection />
      </main>
      <ContactFooter onOpenInstall={handleOpenInstall} />
      <InstallModal
        open={installModal.open}
        initialMode={installModal.mode}
        onClose={handleCloseInstall}
      />
    </div>
  );
}
