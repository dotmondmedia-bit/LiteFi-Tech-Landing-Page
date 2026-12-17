import { ABOUT_PILLARS } from '../data/landingData';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full bg-[#f4f8f2]"
    >
      <div className="mx-auto max-w-[1440px] px-[20px] py-[44px] md:px-[40px] md:py-[68px] lg:px-[76px] lg:py-[68px]">
        <div className="flex flex-col gap-[24px] lg:flex-row lg:items-center lg:gap-[56px]">
          {/* Editorial automotive photo */}
          <div className="relative w-full h-[240px] md:h-[330px] lg:w-[590px] lg:h-[446px] lg:shrink-0 rounded-[16px] overflow-hidden">
            <img
              alt="Driver holding a smartphone beside an open car door"
              src="/assets/about-vehicle-owner.png"
              className="size-full object-cover rounded-[16px]"
            />
          </div>

          {/* Copy + 3 pillars */}
          <div className="flex flex-1 flex-col gap-[15px] md:gap-[17px] items-start">
            <p className="font-bold text-[11px] leading-[17px] tracking-[1.35px] text-[#496458]">
              ABOUT LITEFI &nbsp; / &nbsp; 02
            </p>

            <h2
              id="about-heading"
              className="font-bold text-[32px] leading-[36px] tracking-[-1.2px] md:text-[44px] md:leading-[48px] md:tracking-[-1.892px] text-[#103e2d]"
            >
              We’re making vehicle ownership simpler.
            </h2>

            <p className="font-normal text-[15px] leading-[23px] md:text-[16px] md:leading-[24px] text-[#496458]">
              LiteFi brings vehicle protection and maintenance together. We combine digital tools and easy access to services so drivers can make more informed decisions.
            </p>

            <div className="flex flex-col gap-[14px] md:gap-[17px] w-full pt-1">
              {ABOUT_PILLARS.map((pillar) => (
                <div key={pillar.number} className="flex items-start gap-[12px]">
                  <span className="inline-flex items-center justify-center rounded-[6px] bg-[#e6ffd4] px-[7px] py-[4px] font-bold text-[11px] leading-[17px] tracking-[1.35px] text-[#103e2d] shrink-0">
                    {pillar.number}
                  </span>
                  <div className="flex flex-col gap-[2px]">
                    <h3 className="font-bold text-[14px] leading-[21px] text-[#103e2d]">
                      {pillar.title}
                    </h3>
                    <p className="font-normal text-[13px] leading-[20px] text-[#496458]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
