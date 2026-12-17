import { ActionButton } from './ActionButton';
import type { ModalDestination } from '../data/landingData';

interface HeroSectionProps {
  onOpenModal: (destination: ModalDestination) => void;
  onScrollToServices: () => void;
}

export function HeroSection({ onOpenModal, onScrollToServices }: HeroSectionProps) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="w-full bg-[#092d21]"
    >
      <div className="mx-auto max-w-[1440px] px-[20px] py-[27px] md:px-[40px] md:py-[38px] lg:px-[76px] lg:py-[44px]">
        <div className="flex flex-col gap-[26px] md:gap-[32px] lg:flex-row lg:items-center lg:gap-[40px]">
          {/* Left Copy Column */}
          <div className="flex flex-col items-start gap-[16px] md:gap-[23px] lg:w-[555px] lg:shrink-0">
            <div className="flex items-center gap-[8px]">
              <img
                alt=""
                aria-hidden="true"
                src="/assets/icon-spark-dot.svg"
                className="size-[15px] shrink-0"
              />
              <p className="font-bold text-[11px] leading-[17px] tracking-[1.35px] text-[#b5fe81] uppercase">
                SMARTER VEHICLE PROTECTION
              </p>
            </div>

            <h1
              id="hero-heading"
              className="font-bold text-[38px] leading-[42px] tracking-[-1.6px] md:text-[56px] md:leading-[62px] md:tracking-[-2.4px] lg:text-[61px] lg:leading-[66px] lg:tracking-[-2.795px] text-white"
            >
              Smarter protection{' '}
              <span className="block text-[#b5fe81]">for every journey.</span>
            </h1>

            <p className="font-normal text-[15px] leading-[23px] md:text-[18px] md:leading-[27px] text-[#d0e3d9] max-w-[469px] md:max-w-none lg:max-w-[469px]">
              From insurance to tracking, inspections and repairs, LiteFi makes it easier to look after your car.
            </p>

            <div className="flex w-full flex-col gap-[10px] sm:w-auto sm:flex-row sm:items-start">
              <ActionButton
                variant="primary"
                icon="diag"
                fullWidthMobile
                onClick={() => onOpenModal('quote')}
              >
                Get Your Car Insured
              </ActionButton>
              <ActionButton
                variant="secondary"
                icon="down"
                fullWidthMobile
                onClick={onScrollToServices}
              >
                Explore Our Services
              </ActionButton>
            </div>
          </div>

          {/* Right Automotive Visual */}
          <div className="relative w-full h-[300px] md:h-[405px] lg:h-[526px] lg:flex-1 rounded-[16px] overflow-hidden">
            <img
              alt="Modern dark green SUV driving along a scenic mountain road"
              src="/assets/hero-vehicle.png"
              className="absolute inset-0 size-full object-cover rounded-[16px]"
            />

            {/* Subtle geometric vector overlay from Figma */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-28.9%_0_0_0]"
            >
              <img
                alt=""
                src="/assets/hero-vector-overlay.svg"
                className="size-full max-w-none object-cover"
              />
            </div>

            {/* Top-left editorial badge */}
            <div className="absolute left-[14px] top-[14px] rounded-[9px] bg-[#092d21] px-[13px] py-[11px] flex flex-col gap-[4px] md:gap-[7px]">
              <p className="font-bold text-[10px] leading-[15px] text-[#b5fe81] whitespace-nowrap">
                THE LITEFI DRIVE
              </p>
              <p className="font-medium text-[9px] leading-[14px] text-[#dbf0de] whitespace-nowrap">
                01 / VEHICLE CARE
              </p>
            </div>

            {/* Bottom-left illustrative preview card */}
            <div className="absolute bottom-[14px] left-[14px] right-[14px] sm:right-auto md:bottom-[20px] md:left-[20px] rounded-[9px] bg-white px-[13px] py-[11px] shadow-sm">
              <div className="flex items-center gap-[10px]">
                <div className="rounded-[6px] bg-[#e6ffd4] p-[7px] shrink-0">
                  <img
                    alt=""
                    aria-hidden="true"
                    src="/assets/icon-shield-check.svg"
                    className="size-[19px]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-[10px] leading-[15px] text-[#496458]">
                    Illustrative preview
                  </p>
                  <p className="font-bold text-[13px] md:text-[14px] leading-[20px] md:leading-[21px] text-[#103e2d] truncate">
                    Your journey, better protected.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
