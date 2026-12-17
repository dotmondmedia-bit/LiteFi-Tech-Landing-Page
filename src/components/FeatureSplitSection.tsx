import type { ReactNode } from 'react';
import { ActionButton } from './ActionButton';

interface FeatureSplitSectionProps {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  onCtaClick: () => void;
  visual: ReactNode;
  theme?: 'light' | 'dark' | 'mint-tint';
  visualPositionDesktop?: 'left' | 'right';
}

export function FeatureSplitSection({
  id,
  eyebrow,
  heading,
  description,
  bullets,
  ctaLabel,
  onCtaClick,
  visual,
  theme = 'light',
  visualPositionDesktop = 'right',
}: FeatureSplitSectionProps) {
  const isDark = theme === 'dark';

  const bgClass =
    theme === 'dark'
      ? 'bg-[#103e2d]'
      : theme === 'mint-tint'
        ? 'bg-[#f2f8f0]'
        : 'bg-white';

  const eyebrowColor = isDark ? 'text-[#b5fe81]' : 'text-[#496458]';
  const headingColor = isDark ? 'text-white' : 'text-[#103e2d]';
  const bodyColor = isDark ? 'text-[#d6e9dc]' : 'text-[#496458]';
  const bulletColor = isDark ? 'text-[#e3f2e5]' : 'text-[#103e2d]';
  const checkIconSrc = isDark
    ? '/assets/icon-check-lime.svg'
    : '/assets/icon-check-dark.svg';

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`w-full ${bgClass}`}>
      <div className="mx-auto max-w-[1440px] px-[20px] py-[47px] md:px-[40px] md:py-[60px] lg:px-[76px] lg:py-[78px]">
        <div className="flex flex-col gap-[25px] lg:flex-row lg:items-center lg:gap-[70px]">
          {/* Copy Column (Always first on Mobile & Tablet, ordered on Desktop) */}
          <div
            className={`flex flex-1 flex-col items-start gap-[15px] md:gap-[17px] ${
              visualPositionDesktop === 'left' ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <p
              className={`font-bold text-[11px] leading-[17px] tracking-[1.2px] ${eyebrowColor}`}
            >
              {eyebrow}
            </p>

            <h2
              id={`${id}-heading`}
              className={`font-bold text-[32px] leading-[36px] tracking-[-1.2px] md:text-[42px] md:leading-[45px] md:tracking-[-1.6px] lg:text-[46px] lg:leading-[50px] lg:tracking-[-1.84px] ${headingColor}`}
            >
              {heading}
            </h2>

            <p
              className={`font-normal text-[15px] leading-[23px] md:text-[17px] md:leading-[26px] ${bodyColor}`}
            >
              {description}
            </p>

            <ul className="flex flex-col gap-[8px] w-full">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-[9px]">
                  <img
                    alt=""
                    aria-hidden="true"
                    src={checkIconSrc}
                    className="mt-[2.5px] size-[16px] shrink-0"
                  />
                  <span
                    className={`font-medium text-[14px] leading-[21px] ${bulletColor}`}
                  >
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>

            <ActionButton
              variant="primary"
              icon="arrow"
              fullWidthMobile
              onClick={onCtaClick}
              className="py-[13px] px-[16px]"
            >
              {ctaLabel}
            </ActionButton>
          </div>

          {/* Visual Column (Always second on Mobile & Tablet, ordered on Desktop) */}
          <div
            className={`w-full lg:w-[625px] lg:shrink-0 ${
              visualPositionDesktop === 'left' ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            {visual}
          </div>
        </div>
      </div>
    </section>
  );
}
