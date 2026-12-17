import { ActionButton } from './ActionButton';
import { AnimatedRoadTrack } from './AnimatedRoadTrack';
import type { ModalDestination } from '../data/landingData';

interface FinalCTASectionProps {
  onOpenModal: (destination: ModalDestination) => void;
  onScrollToServices: () => void;
}

export function FinalCTASection({
  onOpenModal,
  onScrollToServices,
}: FinalCTASectionProps) {
  return (
    <section
      id="get-started"
      aria-labelledby="final-cta-heading"
      className="w-full bg-[#092d21]"
    >
      <div className="mx-auto max-w-[1440px] px-[20px] py-[39px] md:px-[40px] md:py-[65px] lg:px-[76px] lg:py-[65px]">
        <div className="flex flex-col gap-[22px] lg:flex-row lg:items-center lg:gap-[22px]">
          <div className="flex flex-col items-start gap-[14px] lg:w-[650px] lg:shrink-0">
            <p className="font-bold text-[11px] leading-[17px] tracking-[1.25px] text-[#b5fe81]">
              READY FOR THE ROAD?
            </p>
            <h2
              id="final-cta-heading"
              className="font-bold text-[36px] leading-[39px] tracking-[-1.4px] md:text-[52px] md:leading-[57px] md:tracking-[-2.132px] text-white"
            >
              Your vehicle deserves smarter care.
            </h2>
            <p className="font-normal text-[15px] leading-[23px] md:text-[17px] md:leading-[26px] text-[#d2e6db]">
              Protect your vehicle, stay connected and access the services you need with LiteFi.
            </p>
            <div className="flex w-full flex-col gap-[9px] sm:w-auto sm:flex-row sm:items-start">
              <ActionButton
                variant="primary"
                icon="arrow"
                fullWidthMobile
                onClick={() => onOpenModal('quote')}
                className="px-[15px] py-[13px]"
              >
                Get Started with LiteFi
              </ActionButton>
              <ActionButton
                variant="secondary"
                icon="down"
                fullWidthMobile
                onClick={onScrollToServices}
                className="border-[#769487] px-[15px] py-[13px]"
              >
                Explore Our Services
              </ActionButton>
            </div>
          </div>

          <div className="w-full h-[104px] md:h-[134px] lg:h-[238px] lg:flex-1 flex items-center justify-center">
            <AnimatedRoadTrack />
          </div>
        </div>
      </div>
    </section>
  );
}
