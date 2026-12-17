import { useEffect, useState } from 'react';
import { SAMPLE_WORKSHOPS } from '../data/landingData';

const WORKSHOP_WALKTHROUGH = [
  {
    area: 'Sample area north',
    service: 'All services',
    activeWorkshopId: 'workshop-a',
    label: 'Choose an area',
  },
  {
    area: 'Sample area north',
    service: 'Diagnostics & Brakes',
    activeWorkshopId: 'workshop-a',
    label: 'Pick a service',
  },
  {
    area: 'Sample area',
    service: 'All services',
    activeWorkshopId: 'workshop-a',
    label: 'Review matching workshops',
  },
  {
    area: 'Sample area',
    service: 'All services',
    activeWorkshopId: 'workshop-b',
    label: 'Select a workshop on the map',
  },
] as const;

export function InsurancePreviewVisual() {
  return (
    <div className="relative h-[304px] md:h-[385px] lg:h-[438px] w-full rounded-[15px] overflow-hidden">
      <img
        alt="Modern silver SUV parked inside a contemporary concrete structure"
        src="/assets/insurance-car.png"
        className="size-full object-cover rounded-[15px]"
      />
      <div className="absolute left-[15px] top-[15px] rounded-[6px] bg-[#092d21] px-[8px] py-[6px]">
        <p className="font-bold text-[9px] leading-[14px] text-[#b5fe81] whitespace-nowrap">
          ILLUSTRATIVE PREVIEW
        </p>
      </div>
      <div className="absolute bottom-[16px] left-[16px] right-[16px] sm:right-auto sm:w-[300px] md:bottom-[20px] md:left-[20px] rounded-[10px] border border-[#d9e7dc] bg-white px-[13px] py-[12px] flex flex-col gap-[7px]">
        <p className="font-bold text-[18px] leading-[27px] text-[#103e2d]">
          Review your cover
        </p>
        <div className="h-px w-full bg-[#d9e7dc]" />
        <div className="flex items-center gap-[9px]">
          <img
            alt=""
            aria-hidden="true"
            src="/assets/icon-doc-sm.svg"
            className="size-[15px] shrink-0"
          />
          <p className="font-semibold text-[11px] leading-[17px] tracking-[1.2px] text-[#496458]">
            Coverage &nbsp;/&nbsp; Exclusions &nbsp;/&nbsp; Terms
          </p>
        </div>
      </div>
    </div>
  );
}

export function TrackingMapPreview() {
  return (
    <div className="relative h-[304px] md:h-[385px] lg:h-[438px] w-full rounded-[14px] bg-[#e4eddf] overflow-hidden">
      <img
        alt="Illustrative map preview showing roads, green areas, and a sample route"
        src="/assets/tracking-map-bg.svg"
        className="absolute inset-0 size-full object-cover"
      />

      <div className="absolute left-[12px] top-[12px] rounded-[6px] bg-[#092d21] px-[8px] py-[6px]">
        <p className="font-bold text-[9px] leading-[14px] text-[#b5fe81] whitespace-nowrap">
          PRODUCT PREVIEW · NOT LIVE
        </p>
      </div>

      {/* Vehicle marker aligned with the SVG route endpoint */}
      <div
        aria-hidden="true"
        className="absolute left-[64%] top-[42%] rounded-[20px] bg-[#103e2d] p-[8px] shadow-md"
      >
        <img
          alt=""
          src="/assets/icon-car-light.svg"
          className="size-[18px]"
        />
      </div>

      <div className="absolute bottom-[17px] left-[12px] right-[12px] sm:right-auto sm:w-[286px] rounded-[9px] bg-white px-[10px] py-[9px] flex items-center gap-[9px] shadow-sm">
        <div className="rounded-[6px] bg-[#e6ffd4] p-[6px] shrink-0">
          <img
            alt=""
            aria-hidden="true"
            src="/assets/icon-pin-17.svg"
            className="size-[17px]"
          />
        </div>
        <div className="min-w-0">
          <p className="font-bold text-[12px] leading-[18px] text-[#103e2d] truncate">
            Sample location
          </p>
          <p className="font-medium text-[10px] leading-[15px] text-[#496458] truncate">
            Example vehicle · Trip history preview
          </p>
        </div>
      </div>
    </div>
  );
}

export function InspectionPreviewVisual() {
  return (
    <div className="relative h-[304px] md:h-[385px] lg:h-[438px] w-full rounded-[15px] overflow-hidden">
      <img
        alt="Automotive technician inspecting a car engine bay in a clean workshop"
        src="/assets/inspection-technician.png"
        className="size-full object-cover rounded-[15px]"
      />
      <div className="absolute left-[15px] top-[15px] rounded-[6px] bg-[#092d21] px-[8px] py-[6px]">
        <p className="font-bold text-[9px] leading-[14px] text-[#b5fe81] whitespace-nowrap">
          ILLUSTRATIVE PREVIEW
        </p>
      </div>
      <div className="absolute bottom-[16px] left-[16px] right-[16px] sm:right-auto sm:w-[290px] md:bottom-[20px] md:left-[20px] rounded-[10px] border border-[#d9e7dc] bg-white px-[13px] py-[12px] flex flex-col gap-[7px]">
        <p className="font-bold text-[18px] leading-[27px] text-[#103e2d]">
          Plan an inspection
        </p>
        <div className="flex items-center gap-[8px]">
          <img
            alt=""
            aria-hidden="true"
            src="/assets/icon-calendar.svg"
            className="size-[15px] shrink-0"
          />
          <p className="font-semibold text-[11px] leading-[17px] tracking-[1.2px] text-[#496458]">
            Example: 12 Jan · 10:30 AM
          </p>
        </div>
        <p className="font-medium text-[10px] leading-[15px] text-[#496458]">
          Report access varies by provider
        </p>
      </div>
    </div>
  );
}

export function WorkshopFinderPreview() {
  const [selectedService, setSelectedService] = useState<
    'All services' | 'Diagnostics & Brakes' | 'Tyres & Service'
  >('All services');
  const [selectedArea, setSelectedArea] = useState<
    'Sample area' | 'Sample area north' | 'Sample area central'
  >('Sample area north');
  const [activeWorkshopId, setActiveWorkshopId] = useState<string>('workshop-a');
  const [walkthroughStep, setWalkthroughStep] = useState(0);
  const [walkthroughPlaying, setWalkthroughPlaying] = useState(true);

  const currentWalkthroughStep = WORKSHOP_WALKTHROUGH[walkthroughStep];

  useEffect(() => {
    if (!walkthroughPlaying) return;

    const intervalId = window.setInterval(() => {
      setWalkthroughStep((current) => (current + 1) % WORKSHOP_WALKTHROUGH.length);
    }, 2400);

    return () => window.clearInterval(intervalId);
  }, [walkthroughPlaying]);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionPreference.matches) setWalkthroughPlaying(false);

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) setWalkthroughPlaying(false);
    };

    motionPreference.addEventListener('change', handleMotionPreferenceChange);
    return () =>
      motionPreference.removeEventListener('change', handleMotionPreferenceChange);
  }, []);

  useEffect(() => {
    const step = WORKSHOP_WALKTHROUGH[walkthroughStep];
    setSelectedArea(step.area);
    setSelectedService(step.service);
    setActiveWorkshopId(step.activeWorkshopId);
  }, [walkthroughStep]);

  const pauseForManualControl = () => setWalkthroughPlaying(false);

  const toggleWalkthrough = () => {
    if (walkthroughPlaying) {
      setWalkthroughPlaying(false);
      return;
    }

    const firstStep = WORKSHOP_WALKTHROUGH[0];
    setWalkthroughStep(0);
    setSelectedArea(firstStep.area);
    setSelectedService(firstStep.service);
    setActiveWorkshopId(firstStep.activeWorkshopId);
    setWalkthroughPlaying(true);
  };

  const cycleService = () => {
    pauseForManualControl();
    setSelectedService((prev) =>
      prev === 'All services'
        ? 'Diagnostics & Brakes'
        : prev === 'Diagnostics & Brakes'
          ? 'Tyres & Service'
          : 'All services'
    );
  };

  const cycleArea = () => {
    pauseForManualControl();
    setSelectedArea((prev) =>
      prev === 'Sample area'
        ? 'Sample area north'
        : prev === 'Sample area north'
          ? 'Sample area central'
          : 'Sample area'
    );
  };

  const filteredWorkshops = SAMPLE_WORKSHOPS.filter((w) => {
    const matchService =
      selectedService === 'All services' || w.category === selectedService;
    const matchArea =
      selectedArea === 'Sample area' || w.area === selectedArea;
    return matchService && matchArea;
  });

  return (
    <div className="w-full rounded-[15px] bg-[#e4eee1] p-[12px] flex flex-col gap-[10px]">
      {/* Header */}
      <div className="flex items-center justify-between w-full">
        <p className="font-bold text-[15px] md:text-[17px] leading-[21px] md:leading-[26px] text-[#103e2d]">
          Workshop finder
        </p>
        <div className="rounded-[5px] bg-[#092d21] px-[6px] py-[4px]">
          <p className="font-bold text-[9px] leading-[14px] text-[#b5fe81]">
            ILLUSTRATIVE
          </p>
        </div>
      </div>

      {/* Interactive sample filters */}
      <div className="grid grid-cols-2 gap-[7px] w-full">
        <button
          type="button"
          onClick={cycleArea}
          title="Filter sample area (illustrative preview)"
          className={`flex items-center gap-[9px] rounded-[9px] bg-white px-[10px] py-[9px] text-left hover:bg-[#f9fcf7] transition-all duration-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103e2d] ${
            walkthroughPlaying && walkthroughStep === 0
              ? 'ring-2 ring-[#b5fe81] shadow-sm'
              : ''
          }`}
        >
          <span className="rounded-[6px] bg-[#e6ffd4] p-[6px] shrink-0">
            <img
              alt=""
              aria-hidden="true"
              src="/assets/icon-pin-17.svg"
              className="size-[17px]"
            />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-bold text-[12px] leading-[18px] text-[#103e2d]">
              Location
            </span>
            <span className="block font-medium text-[10px] leading-[15px] text-[#496458] truncate">
              {selectedArea}
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={cycleService}
          title="Filter sample service type (illustrative preview)"
          className={`flex items-center gap-[9px] rounded-[9px] bg-white px-[10px] py-[9px] text-left hover:bg-[#f9fcf7] transition-all duration-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103e2d] ${
            walkthroughPlaying && walkthroughStep === 1
              ? 'ring-2 ring-[#b5fe81] shadow-sm'
              : ''
          }`}
        >
          <span className="rounded-[6px] bg-[#e6ffd4] p-[6px] shrink-0">
            <img
              alt=""
              aria-hidden="true"
              src="/assets/icon-search-17.svg"
              className="size-[17px]"
            />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-bold text-[12px] leading-[18px] text-[#103e2d]">
              Service type
            </span>
            <span className="block font-medium text-[10px] leading-[15px] text-[#496458] truncate">
              {selectedService}
            </span>
          </span>
        </button>
      </div>

      <div className="flex items-center justify-between gap-[8px] rounded-[8px] bg-white/70 px-[9px] py-[6px]">
        <p className="min-w-0 font-semibold text-[10px] leading-[15px] text-[#496458]">
          {walkthroughPlaying
            ? `${String(walkthroughStep + 1).padStart(2, '0')} / 04 · ${currentWalkthroughStep.label}`
            : 'Manual preview · choose an area or service'}
        </p>
        <button
          type="button"
          onClick={toggleWalkthrough}
          aria-label={walkthroughPlaying ? 'Pause walkthrough' : 'Play walkthrough'}
          aria-pressed={walkthroughPlaying}
          className="shrink-0 rounded-[6px] px-[7px] py-[4px] font-bold text-[10px] leading-[15px] text-[#103e2d] hover:bg-[#e6ffd4] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103e2d]"
        >
          {walkthroughPlaying ? 'Pause' : 'Play walkthrough'}
        </button>
      </div>

      {/* Results + Map */}
      <div className="flex flex-col md:flex-row gap-[9px] w-full">
        <div
          className={`flex flex-col gap-[7px] w-full md:w-[212px] md:shrink-0 rounded-[10px] transition-shadow duration-500 ${
            walkthroughPlaying && walkthroughStep === 2
              ? 'ring-2 ring-[#b5fe81] ring-offset-2'
              : ''
          }`}
        >
          {filteredWorkshops.length > 0 ? (
            filteredWorkshops.map((workshop) => {
              const isSelected = activeWorkshopId === workshop.id;
              return (
                <button
                  key={workshop.id}
                  type="button"
                  onClick={() => {
                    pauseForManualControl();
                    setActiveWorkshopId(workshop.id);
                  }}
                  className={`flex items-center gap-[9px] rounded-[9px] bg-white px-[10px] py-[9px] text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103e2d] ${
                    isSelected
                      ? 'ring-1 ring-[#103e2d]/35'
                      : 'hover:bg-[#f9fcf7]'
                  }`}
                >
                  <span className="rounded-[6px] bg-[#e6ffd4] p-[6px] shrink-0">
                    <img
                      alt=""
                      aria-hidden="true"
                      src="/assets/icon-car-dark.svg"
                      className="size-[17px]"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-[12px] leading-[18px] text-[#103e2d] truncate">
                      {workshop.name}
                    </span>
                    <span className="block font-medium text-[10px] leading-[15px] text-[#496458] truncate">
                      {workshop.services}
                    </span>
                  </span>
                </button>
              );
            })
          ) : (
            <button
              type="button"
              onClick={() => {
                pauseForManualControl();
                setSelectedArea('Sample area');
                setSelectedService('All services');
              }}
              className="rounded-[9px] bg-white px-[10px] py-[12px] text-left text-[11px] text-[#496458] hover:text-[#103e2d] cursor-pointer"
            >
              No sample match. Click to reset filters.
            </button>
          )}
        </div>

        <div
          className={`relative h-[204px] md:h-[249px] w-full md:flex-1 rounded-[14px] bg-[#e4eddf] overflow-hidden transition-shadow duration-500 ${
            walkthroughPlaying && walkthroughStep === 3
              ? 'ring-2 ring-[#b5fe81] ring-offset-2'
              : ''
          }`}
        >
          <img
            alt="Illustrative map preview showing sample workshop pin locations"
            src="/assets/workshops-map-bg.svg"
            className="absolute inset-0 size-full object-cover"
          />
          {filteredWorkshops.map((workshop) => {
            const isSelected = activeWorkshopId === workshop.id;
            return (
              <button
                key={workshop.id}
                type="button"
                aria-label={`${workshop.name} map marker`}
                style={{
                  left: workshop.markerPosition.left,
                  top: workshop.markerPosition.top,
                }}
                onClick={() => {
                  pauseForManualControl();
                  setActiveWorkshopId(workshop.id);
                }}
                className={`absolute rounded-[20px] p-[8px] transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103e2d] ${
                  isSelected
                    ? 'bg-[#103e2d] scale-110 ring-2 ring-[#b5fe81]'
                    : 'bg-[#103e2d]/85 hover:scale-105'
                }`}
              >
                <img
                  alt=""
                  aria-hidden="true"
                  src="/assets/icon-pin-light.svg"
                  className="size-[18px]"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
