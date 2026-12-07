/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {CatalogSection} from './components/CatalogSection';
import {LegalComplianceSection} from './components/LegalComplianceSection';
import {FacilitiesSection} from './components/FacilitiesSection';
import {FaqAndContactSection} from './components/FaqAndContactSection';
import {Footer} from './components/Footer';
import {PdfViewerModal} from './components/PdfViewerModal';
import {FloatingWhatsAppButton} from './components/FloatingWhatsAppButton';

export default function App() {
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [selectedQuoteProduct, setSelectedQuoteProduct] = useState('');
  const [selectedQuoteCategory, setSelectedQuoteCategory] = useState('Tas TNI & Polri');

  const handleRequestQuoteForProduct = (productName: string, category: string) => {
    setSelectedQuoteProduct(productName);
    setSelectedQuoteCategory(category);
    const contactEl = document.getElementById('kontak');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8FA] text-[#0F172A]">
      <Navbar />

      <main className="flex-1">
        <HeroSection onOpenPdfModal={() => setPdfModalOpen(true)} />
        <AboutSection />
        <CatalogSection onRequestQuoteForProduct={handleRequestQuoteForProduct} />
        <LegalComplianceSection onOpenPdfModal={() => setPdfModalOpen(true)} />
        <FacilitiesSection />
        <FaqAndContactSection
          preselectedProduct={selectedQuoteProduct}
          preselectedCategory={selectedQuoteCategory}
        />
      </main>

      <Footer onOpenPdfModal={() => setPdfModalOpen(true)} />

      <PdfViewerModal open={pdfModalOpen} onClose={() => setPdfModalOpen(false)} />
      <FloatingWhatsAppButton />
    </div>
  );
}
