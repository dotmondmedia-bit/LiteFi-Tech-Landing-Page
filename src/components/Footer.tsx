import { LiteFiLogo } from './LiteFiLogo';
import type { ModalDestination } from '../data/landingData';

interface FooterProps {
  onOpenModal: (destination: ModalDestination) => void;
  onScrollToSection: (sectionId: string) => void;
}

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: '#contact',
    iconSrc: '/assets/social-facebook.svg',
  },
  {
    name: 'Twitter',
    href: '#contact',
    iconSrc: '/assets/social-twitter.svg',
  },
  {
    name: 'Instagram',
    href: '#contact',
    iconSrc: '/assets/social-instagram.svg',
  },
  {
    name: 'LinkedIn',
    href: '#contact',
    iconSrc: '/assets/social-linkedin.svg',
  },
];

export function Footer({ onOpenModal, onScrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="w-full bg-[#f5f9f3]">
      <div className="mx-auto max-w-[1440px] px-[20px] py-[34px] md:px-[40px] md:py-[49px] lg:px-[76px] lg:py-[49px] flex flex-col gap-[24px] md:gap-[30px]">
        {/* Top Row: Brand Identity + 4 Link Groups */}
        <div className="flex flex-col gap-[22px] lg:flex-row lg:items-start lg:gap-[56px]">
          <div className="flex flex-col items-start gap-[11px] lg:w-[264px] lg:shrink-0">
            <div className="hidden md:block">
              <LiteFiLogo
                variant="lime"
                size="footer-desktop"
                onClick={() => onScrollToSection('hero')}
              />
            </div>
            <div className="block md:hidden">
              <LiteFiLogo
                variant="lime"
                size="footer-mobile"
                onClick={() => onScrollToSection('hero')}
              />
            </div>

            <p className="font-medium text-[13px] leading-[20px] text-[#496458]">
              Vehicle protection and care, in one place.
            </p>

            {/* Configurable contact details placeholder matching Figma */}
            <p className="font-normal text-[12px] leading-[18px] text-[#496458]">
              Lagos, Nigeria
              <br />
              <a
                href="mailto:litefi@support.com"
                className="hover:text-[#103e2d] underline-offset-2 hover:underline"
              >
                litefi@support.com
              </a>
              {', '}
              <a
                href="tel:+2341234456789"
                className="hover:text-[#103e2d] underline-offset-2 hover:underline"
              >
                +2341234456789
              </a>
            </p>
          </div>

          <div className="flex-1 grid grid-cols-2 gap-x-[15px] gap-y-[15px] lg:grid-cols-4">
            {/* Company */}
            <div className="flex flex-col gap-[7px]">
              <h2 className="font-bold text-[14px] leading-[21px] text-[#103e2d]">
                Company
              </h2>
              <button
                type="button"
                onClick={() => onScrollToSection('about')}
                className="text-left font-medium text-[13px] leading-[20px] text-[#496458] hover:text-[#103e2d] transition-colors cursor-pointer"
              >
                About LiteFi
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection('contact')}
                className="text-left font-medium text-[13px] leading-[20px] text-[#496458] hover:text-[#103e2d] transition-colors cursor-pointer"
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection('faqs')}
                className="text-left font-medium text-[13px] leading-[20px] text-[#496458] hover:text-[#103e2d] transition-colors cursor-pointer"
              >
                FAQs
              </button>
            </div>

            {/* Services */}
            <div className="flex flex-col gap-[7px]">
              <h2 className="font-bold text-[14px] leading-[21px] text-[#103e2d]">
                Services
              </h2>
              <button
                type="button"
                onClick={() => onScrollToSection('insurance')}
                className="text-left font-medium text-[13px] leading-[20px] text-[#496458] hover:text-[#103e2d] transition-colors cursor-pointer"
              >
                Car Insurance
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection('tracking')}
                className="text-left font-medium text-[13px] leading-[20px] text-[#496458] hover:text-[#103e2d] transition-colors cursor-pointer"
              >
                Vehicle Tracking
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection('inspection')}
                className="text-left font-medium text-[13px] leading-[20px] text-[#496458] hover:text-[#103e2d] transition-colors cursor-pointer"
              >
                Vehicle Inspection
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection('workshops')}
                className="text-left font-medium text-[13px] leading-[20px] text-[#496458] hover:text-[#103e2d] transition-colors cursor-pointer"
              >
                Workshop Booking
              </button>
            </div>

            {/* Support */}
            <div className="flex flex-col gap-[7px]">
              <h2 className="font-bold text-[14px] leading-[21px] text-[#103e2d]">
                Support
              </h2>
              <button
                type="button"
                onClick={() => onScrollToSection('faqs')}
                className="text-left font-medium text-[13px] leading-[20px] text-[#496458] hover:text-[#103e2d] transition-colors cursor-pointer"
              >
                Help and Support
              </button>
              <a
                href="mailto:litefi@support.com"
                className="text-left font-medium text-[13px] leading-[20px] text-[#496458] hover:text-[#103e2d] transition-colors"
              >
                Contact Support
              </a>
            </div>

            {/* Legal */}
            <div className="flex flex-col gap-[7px]">
              <h2 className="font-bold text-[14px] leading-[21px] text-[#103e2d]">
                Legal
              </h2>
              <button
                type="button"
                onClick={() => onOpenModal('privacy')}
                className="text-left font-medium text-[13px] leading-[20px] text-[#496458] hover:text-[#103e2d] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('terms')}
                className="text-left font-medium text-[13px] leading-[20px] text-[#496458] hover:text-[#103e2d] transition-colors cursor-pointer"
              >
                Terms and Conditions
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('disclosures')}
                className="text-left font-medium text-[13px] leading-[20px] text-[#496458] hover:text-[#103e2d] transition-colors cursor-pointer"
              >
                Insurance Disclosures
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-[#d9e7dc]" />

        {/* Bottom Copyright & Social Icons */}
        <div className="flex flex-col gap-[12px] md:flex-row md:items-center md:justify-between">
          <p className="font-medium text-[12px] leading-[18px] text-[#496458]">
            © {currentYear} LiteFi. All rights reserved.
          </p>

          <div className="flex items-center gap-[7px]">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={`LiteFi on ${social.name} (placeholder link)`}
                className="inline-flex items-center justify-center rounded-full hover:opacity-80 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103e2d]"
              >
                <img
                  alt=""
                  aria-hidden="true"
                  src={social.iconSrc}
                  className="size-[22.928px]"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
