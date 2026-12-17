import { useEffect, useRef, useState } from 'react';
import { LiteFiLogo } from './LiteFiLogo';
import type { ModalDestination } from '../data/landingData';

interface HeaderProps {
  onOpenModal: (destination: ModalDestination) => void;
  onScrollToSection: (sectionId: string) => void;
}

const SERVICE_LINKS = [
  { label: 'Services overview', target: 'services' },
  { label: 'Car Insurance', target: 'insurance' },
  { label: 'Vehicle Tracking', target: 'tracking' },
  { label: 'Vehicle Inspection', target: 'inspection' },
  { label: 'Workshop Booking', target: 'workshops' },
];

export function Header({ onOpenModal, onScrollToSection }: HeaderProps) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNavJump = (sectionId: string) => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    onScrollToSection(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 ${
        scrolled ? 'shadow-sm border-b border-[#dde8df]' : ''
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-[20px] py-[11px] md:px-[40px] md:py-[14px] lg:px-[76px] lg:py-[14px]">
        <div className="relative flex items-center justify-between">
          {/* Logo */}
          <div className="hidden md:block">
            <LiteFiLogo
              variant="dark"
              size="header-desktop"
              onClick={() => handleNavJump('hero')}
            />
          </div>
          <div className="block md:hidden">
            <LiteFiLogo
              variant="dark"
              size="header-mobile"
              onClick={() => handleNavJump('hero')}
            />
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-[27px]"
          >
            <button
              type="button"
              onClick={() => handleNavJump('hero')}
              className="font-semibold text-[14px] leading-[21px] text-[#103e2d] hover:text-[#496458] transition-colors cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103e2d]"
            >
              Home
            </button>

            {/* Accessible Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
                className="inline-flex items-center gap-[5px] font-semibold text-[14px] leading-[21px] text-[#103e2d] hover:text-[#496458] transition-colors cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103e2d]"
              >
                <span>Services</span>
                <img
                  alt=""
                  aria-hidden="true"
                  src="/assets/icon-chevron-down-dark.svg"
                  className={`size-[13px] transition-transform duration-150 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {servicesOpen && (
                <div
                  role="menu"
                  aria-label="LiteFi Services"
                  className="absolute left-0 top-full mt-3 w-[220px] rounded-[8px] bg-[#f2f8ef] border border-[#dde8df] shadow-lg px-[12px] py-[9px] flex flex-col gap-[4px] z-50"
                >
                  {SERVICE_LINKS.map((item) => (
                    <button
                      key={item.target}
                      role="menuitem"
                      type="button"
                      onClick={() => handleNavJump(item.target)}
                      className="w-full text-left px-[8px] py-[8px] rounded-[6px] font-semibold text-[14px] text-[#103e2d] hover:bg-[#e6ffd4] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103e2d]"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNavJump('about')}
              className="font-semibold text-[14px] leading-[21px] text-[#103e2d] hover:text-[#496458] transition-colors cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103e2d]"
            >
              About Us
            </button>

            <button
              type="button"
              onClick={() => handleNavJump('faqs')}
              className="font-semibold text-[14px] leading-[21px] text-[#103e2d] hover:text-[#496458] transition-colors cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103e2d]"
            >
              FAQs
            </button>

            <button
              type="button"
              onClick={() => handleNavJump('contact')}
              className="font-semibold text-[14px] leading-[21px] text-[#103e2d] hover:text-[#496458] transition-colors cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103e2d]"
            >
              Contact
            </button>
          </nav>

          {/* Header Actions + Tablet/Mobile Menu Trigger */}
          <div className="flex items-center gap-[8px] md:gap-[17px]" ref={mobileMenuRef}>
            <button
              type="button"
              onClick={() => onOpenModal('sign-in')}
              className="hidden md:inline-block font-bold text-[14px] leading-[21px] text-[#103e2d] hover:text-[#496458] transition-colors cursor-pointer rounded px-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103e2d]"
            >
              Sign In
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('quote')}
              className="inline-flex items-center gap-[10px] rounded-[8px] bg-[#b5fe81] hover:bg-[#a6f66e] active:bg-[#97ed5b] px-[17px] py-[12px] font-bold text-[14px] leading-[21px] text-[#103e2d] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103e2d]"
            >
              <span className="whitespace-nowrap">Get Insured</span>
              <img
                alt=""
                aria-hidden="true"
                src="/assets/icon-arrow-diag.svg"
                className="hidden md:block size-[16px] shrink-0"
              />
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center rounded-[8px] bg-[#f0f6ef] hover:bg-[#e6ffd4] p-[12px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103e2d]"
            >
              <img
                alt=""
                aria-hidden="true"
                src="/assets/icon-menu.svg"
                className="size-[18px] shrink-0"
              />
            </button>

            {/* Tablet & Mobile Drawer Menu */}
            {mobileMenuOpen && (
              <nav
                aria-label="Mobile navigation"
                className="lg:hidden absolute left-0 right-0 top-full mt-3 rounded-[10px] bg-[#f2f8ef] border border-[#dde8df] shadow-xl px-[12px] py-[12px] flex flex-col gap-[4px] z-50"
              >
                <button
                  type="button"
                  onClick={() => handleNavJump('hero')}
                  className="w-full text-left px-[10px] py-[9px] rounded-[6px] font-semibold text-[14px] text-[#103e2d] hover:bg-[#e6ffd4] transition-colors cursor-pointer"
                >
                  Home
                </button>
                {SERVICE_LINKS.map((item) => (
                  <button
                    key={item.target}
                    type="button"
                    onClick={() => handleNavJump(item.target)}
                    className="w-full text-left px-[10px] py-[9px] rounded-[6px] font-semibold text-[14px] text-[#103e2d] hover:bg-[#e6ffd4] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleNavJump('about')}
                  className="w-full text-left px-[10px] py-[9px] rounded-[6px] font-semibold text-[14px] text-[#103e2d] hover:bg-[#e6ffd4] transition-colors cursor-pointer"
                >
                  About Us
                </button>
                <button
                  type="button"
                  onClick={() => handleNavJump('faqs')}
                  className="w-full text-left px-[10px] py-[9px] rounded-[6px] font-semibold text-[14px] text-[#103e2d] hover:bg-[#e6ffd4] transition-colors cursor-pointer"
                >
                  FAQs
                </button>
                <button
                  type="button"
                  onClick={() => handleNavJump('contact')}
                  className="w-full text-left px-[10px] py-[9px] rounded-[6px] font-semibold text-[14px] text-[#103e2d] hover:bg-[#e6ffd4] transition-colors cursor-pointer"
                >
                  Contact
                </button>
                <div className="my-1 h-px bg-[#d9e7dc]" />
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenModal('sign-in');
                  }}
                  className="w-full text-left px-[10px] py-[9px] rounded-[6px] font-bold text-[14px] text-[#103e2d] hover:bg-[#e6ffd4] transition-colors cursor-pointer"
                >
                  Sign In
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
