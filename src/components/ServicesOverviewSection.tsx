import { SERVICES_OVERVIEW_ITEMS, type ServiceCardItem } from '../data/landingData';

interface ServiceCardProps {
  item: ServiceCardItem;
  onSelect: (targetSectionId: string) => void;
}

export function ServiceCard({ item, onSelect }: ServiceCardProps) {
  const surfaceClass =
    item.variant === 'mint' ? 'bg-[#e6ffd4]' : 'bg-[#f3f9ef]';

  return (
    <article
      className={`${surfaceClass} border border-[#dde8df] rounded-[14px] p-[17px] md:p-[19px] flex flex-col gap-[10px] justify-between transition-transform duration-150 hover:-translate-y-0.5`}
    >
      <div className="flex flex-col gap-[10px]">
        <div className="flex items-center justify-between w-full">
          <div className="bg-[#b5fe81] p-[8px] rounded-[8px] shrink-0">
            <img
              alt=""
              aria-hidden="true"
              src={item.iconSrc}
              className="size-[21px]"
            />
          </div>
          <span className="font-bold text-[11px] leading-[17px] tracking-[1.35px] text-[#496458]">
            {item.index}
          </span>
        </div>

        <h3 className="font-bold text-[20px] leading-[25px] text-[#103e2d]">
          {item.title}
        </h3>

        <p className="font-normal text-[14px] leading-[21px] text-[#496458] md:min-h-[64px]">
          {item.description}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onSelect(item.targetSectionId)}
        className="mt-1 inline-flex items-center gap-[7px] font-bold text-[13px] leading-[20px] text-[#103e2d] hover:text-[#496458] transition-colors cursor-pointer self-start rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103e2d]"
      >
        <span>{item.ctaLabel}</span>
        <img
          alt=""
          aria-hidden="true"
          src="/assets/icon-arrow-diag-sm.svg"
          className="size-[14px] shrink-0"
        />
      </button>
    </article>
  );
}

interface ServicesOverviewSectionProps {
  onScrollToSection: (sectionId: string) => void;
}

export function ServicesOverviewSection({
  onScrollToSection,
}: ServicesOverviewSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="w-full bg-white"
    >
      <div className="mx-auto max-w-[1440px] px-[20px] py-[48px] md:px-[40px] md:py-[76px] lg:p-[76px] flex flex-col gap-[24px] md:gap-[32px]">
        <div className="flex flex-col gap-[8px]">
          <p className="font-bold text-[11px] leading-[17px] tracking-[1.35px] text-[#496458]">
            THE LITEFI TOOLKIT &nbsp; / &nbsp; 01
          </p>
          <h2
            id="services-heading"
            className="font-bold text-[32px] leading-[36px] tracking-[-1.2px] md:text-[44px] md:leading-[48px] md:tracking-[-1.8px] lg:text-[48px] lg:leading-[52px] lg:tracking-[-2.064px] text-[#103e2d]"
          >
            Everything your vehicle needs,{' '}
            <span className="md:block">in one place.</span>
          </h2>
          <p className="font-normal text-[15px] leading-[23px] md:text-[17px] md:leading-[26px] text-[#496458]">
            A simpler way to protect, manage and maintain your vehicle.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2 md:gap-x-[14px] md:gap-y-[32px] lg:grid-cols-4 lg:gap-[14px]">
          {SERVICES_OVERVIEW_ITEMS.map((item) => (
            <ServiceCard
              key={item.id}
              item={item}
              onSelect={onScrollToSection}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
