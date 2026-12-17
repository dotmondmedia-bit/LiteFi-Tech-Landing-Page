import { WHY_LITEFI_BENEFITS } from '../data/landingData';

export function WhyLiteFiSection() {
  return (
    <section
      id="why-litefi"
      aria-labelledby="why-litefi-heading"
      className="w-full bg-[#e6ffd4]"
    >
      <div className="mx-auto max-w-[1440px] px-[20px] py-[47px] md:px-[40px] md:py-[71px] lg:px-[76px] lg:py-[71px] flex flex-col gap-[22px] md:gap-[30px]">
        <div className="flex flex-col gap-[8px] pb-[4px]">
          <p className="font-bold text-[11px] leading-[17px] tracking-[1.25px] text-[#496458]">
            THE LITEFI DIFFERENCE &nbsp; / &nbsp; 08
          </p>
          <h2
            id="why-litefi-heading"
            className="font-bold text-[32px] leading-[36px] tracking-[-1.2px] md:text-[46px] md:leading-[50px] md:tracking-[-1.886px] text-[#103e2d]"
          >
            A smarter way to care for your vehicle.
          </h2>
        </div>

        {/* Desktop: 4 columns | Tablet: 2x2 grid | Mobile: Horizontal-row cards stacked vertically */}
        <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2 md:gap-x-[13px] md:gap-y-[30px] lg:grid-cols-4 lg:gap-[13px]">
          {WHY_LITEFI_BENEFITS.map((benefit) => (
            <article
              key={benefit.title}
              className="rounded-[12px] bg-[#f9fcf7] p-[13px] md:p-[17px] flex flex-row items-start gap-[12px] md:flex-col md:gap-[10px]"
            >
              <div className="rounded-[8px] bg-[#e6ffd4] p-[8px] shrink-0">
                <img
                  alt=""
                  aria-hidden="true"
                  src={benefit.iconSrc}
                  className="size-[22px]"
                />
              </div>
              <div className="flex flex-col gap-[4px]">
                <h3 className="font-bold text-[17px] leading-[26px] md:text-[19px] md:leading-[29px] text-[#103e2d]">
                  {benefit.title}
                </h3>
                <p className="font-normal text-[14px] leading-[21px] text-[#496458]">
                  {benefit.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
