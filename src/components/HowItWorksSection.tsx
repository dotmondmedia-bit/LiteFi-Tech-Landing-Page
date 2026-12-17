import { HOW_IT_WORKS_STEPS } from '../data/landingData';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="w-full bg-white"
    >
      <div className="mx-auto max-w-[1440px] px-[20px] py-[49px] md:px-[40px] md:py-[75px] lg:px-[76px] lg:py-[75px] flex flex-col gap-[24px] md:gap-[30px]">
        <div className="flex flex-col gap-[8px] pb-[4px]">
          <p className="font-bold text-[11px] leading-[17px] tracking-[1.25px] text-[#496458]">
            THE PROCESS &nbsp; / &nbsp; 07
          </p>
          <h2
            id="how-it-works-heading"
            className="font-bold text-[32px] leading-[36px] tracking-[-1.2px] md:text-[46px] md:leading-[50px] md:tracking-[-1.886px] text-[#103e2d]"
          >
            Getting started is simple.
          </h2>
        </div>

        {/* Desktop: 4 columns | Tablet: 2x2 grid | Mobile: Vertical stacked rows */}
        <ol className="grid grid-cols-1 gap-[24px] md:grid-cols-2 md:gap-x-[18px] md:gap-y-[30px] lg:grid-cols-4 lg:gap-[18px]">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <li
              key={step.number}
              className="flex flex-row items-start gap-[12px] md:flex-col md:gap-[17px]"
            >
              {/* Progress marker + line (line shown on Tablet & Desktop) */}
              <div className="flex items-center pt-[8px] md:pt-0 md:w-full">
                <span className="inline-flex items-center justify-center rounded-[10px] bg-[#b5fe81] px-[11px] py-[8px] font-bold text-[12px] leading-[18px] text-[#103e2d] shrink-0">
                  {step.number}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden md:block h-px flex-1 bg-[#b5fe81]"
                />
              </div>

              <div className="flex flex-col gap-[4px] pt-[8px] md:pt-0">
                <h3 className="font-bold text-[20px] leading-[25px] text-[#103e2d]">
                  {step.title}
                </h3>
                <p className="font-normal text-[14px] leading-[21px] text-[#496458]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
