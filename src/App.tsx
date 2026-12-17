import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { FAQSection } from './components/FAQSection';
import { FeatureSplitSection } from './components/FeatureSplitSection';
import {
  InspectionPreviewVisual,
  InsurancePreviewVisual,
  TrackingMapPreview,
  WorkshopFinderPreview,
} from './components/FeatureVisuals';
import { FinalCTASection } from './components/FinalCTASection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { IntegrationPlaceholderModal } from './components/IntegrationPlaceholderModal';
import { ServicesOverviewSection } from './components/ServicesOverviewSection';
import { WhyLiteFiSection } from './components/WhyLiteFiSection';
import type { ModalDestination } from './data/landingData';

export function App() {
  const [activeModal, setActiveModal] = useState<ModalDestination | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 400);
    updateVisibility();

    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  const handleScrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  return (
    <div className="min-h-screen w-full bg-white text-[#103e2d]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#b5fe81] focus:px-4 focus:py-2 focus:font-bold focus:text-[#103e2d]"
      >
        Skip to main content
      </a>

      <Header
        onOpenModal={setActiveModal}
        onScrollToSection={handleScrollToSection}
      />

      <main id="main-content">
        <HeroSection
          onOpenModal={setActiveModal}
          onScrollToServices={() => handleScrollToSection('services')}
        />

        <ServicesOverviewSection onScrollToSection={handleScrollToSection} />

        <AboutSection />

        <FeatureSplitSection
          id="insurance"
          eyebrow="03   /   VEHICLE INSURANCE"
          heading="The right protection starts with LiteFi."
          description="Explore vehicle insurance options and find cover that suits your vehicle and your needs. LiteFi makes it easier to see what you’re choosing."
          bullets={[
            'Explore available motor insurance options.',
            'Request or review a quote.',
            'Check what’s covered, what isn’t and key policy terms.',
            'Access policy information in your account, where supported.',
          ]}
          ctaLabel="Get Insured"
          onCtaClick={() => setActiveModal('quote')}
          visual={<InsurancePreviewVisual />}
          theme="light"
          visualPositionDesktop="right"
        />

        <FeatureSplitSection
          id="tracking"
          eyebrow="04   /   CONNECTED VEHICLE SERVICES"
          heading="Your vehicle. Easier to keep in view."
          description="Stay informed about your vehicle with tracking and monitoring tools that help you stay connected."
          bullets={[
            'Check vehicle location with a compatible, active service.',
            'View trip history where supported.',
            'See available vehicle status and alerts.',
            'Review compatibility before getting started.',
          ]}
          ctaLabel="Explore Vehicle Tracking"
          onCtaClick={() => setActiveModal('tracking')}
          visual={<TrackingMapPreview />}
          theme="dark"
          visualPositionDesktop="left"
        />

        <FeatureSplitSection
          id="inspection"
          eyebrow="05   /   VEHICLE INSPECTION"
          heading="Stay ahead with regular vehicle inspections."
          description="Arrange an inspection and get useful information about your vehicle’s condition and maintenance needs."
          bullets={[
            'Find inspection options and request an appointment.',
            'Review your appointment details and what’s included.',
            'Access inspection reports when the provider offers them.',
          ]}
          ctaLabel="Book an Inspection"
          onCtaClick={() => setActiveModal('inspection')}
          visual={<InspectionPreviewVisual />}
          theme="light"
          visualPositionDesktop="right"
        />

        <FeatureSplitSection
          id="workshops"
          eyebrow="06   /   WORKSHOP DISCOVERY"
          heading="The right workshop is closer than you think."
          description="Discover nearby workshops, explore their services and request a repair appointment."
          bullets={[
            'Narrow your search by area and repair type.',
            'Review workshop details and available services.',
            'Request an appointment, subject to availability.',
          ]}
          ctaLabel="Find a Workshop"
          onCtaClick={() => setActiveModal('workshops')}
          visual={<WorkshopFinderPreview />}
          theme="mint-tint"
          visualPositionDesktop="left"
        />

        <HowItWorksSection />

        <WhyLiteFiSection />

        <FAQSection />

        <FinalCTASection
          onOpenModal={setActiveModal}
          onScrollToServices={() => handleScrollToSection('services')}
        />
      </main>

      <Footer
        onOpenModal={setActiveModal}
        onScrollToSection={handleScrollToSection}
      />

      <IntegrationPlaceholderModal
        destination={activeModal}
        onClose={() => setActiveModal(null)}
      />

      {showBackToTop && (
        <button
          type="button"
          onClick={handleBackToTop}
          aria-label="Back to top"
          title="Back to top"
          className="fixed bottom-[20px] right-[20px] z-40 inline-flex size-[48px] items-center justify-center rounded-full bg-[#b5fe81] shadow-lg transition-colors hover:bg-[#a6f66e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103e2d] md:bottom-[28px] md:right-[28px]"
        >
          <img
            src="/assets/icon-chevron-down-dark.svg"
            alt=""
            aria-hidden="true"
            className="size-[18px] rotate-180"
          />
        </button>
      )}
    </div>
  );
}

export default App;
