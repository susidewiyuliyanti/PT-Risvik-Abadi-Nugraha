/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {CatalogSection} from './components/CatalogSection';
import {LegalComplianceSection} from './components/LegalComplianceSection';
import {FacilitiesSection} from './components/FacilitiesSection';
import {FaqAndContactSection} from './components/FaqAndContactSection';
import {Footer} from './components/Footer';
import {FloatingWhatsAppButton} from './components/FloatingWhatsAppButton';
import {SiteContentProvider} from './context/SiteContentContext';

export default function App() {
  const [selectedQuoteProduct, setSelectedQuoteProduct] = useState('');
  const [selectedQuoteCategory, setSelectedQuoteCategory] = useState('Tas TNI & Polri');
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const handleRequestQuoteForProduct = (productName: string, category: string) => {
    setSelectedQuoteProduct(productName);
    setSelectedQuoteCategory(category);
    const contactEl = document.getElementById('kontak');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <SiteContentProvider>
    <div className="flex min-h-screen flex-col bg-[#F7F8FA] text-[#0F172A]">
      {gmpQuotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <CatalogSection onRequestQuoteForProduct={handleRequestQuoteForProduct} />
        <LegalComplianceSection />
        <FacilitiesSection />
        <FaqAndContactSection
          preselectedProduct={selectedQuoteProduct}
          preselectedCategory={selectedQuoteCategory}
        />
      </main>

      <Footer />

      <FloatingWhatsAppButton />
    </div>
    </SiteContentProvider>
  );
}
