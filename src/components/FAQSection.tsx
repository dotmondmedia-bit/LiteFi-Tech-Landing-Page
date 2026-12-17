import { useState } from 'react';
import { FAQ_ITEMS } from '../data/landingData';

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faqs" aria-labelledby="faqs-heading" className="w-full bg-white">
      <div className="mx-auto max-w-[1440px] px-[20px] py-[49px] md:px-[40px] md:py-[78px] lg:px-[76px] lg:py-[78px]">
        <div className="flex flex-col gap-[22px] lg:flex-row lg:items-start lg:gap-[74px]">
          {/* Intro column */}
          <div className="flex flex-col gap-[13px] lg:w-[410px] lg:shrink-0">
            <div className="flex flex-col gap-[8px] pb-[4px]">
              <p className="font-bold text-[11px] leading-[17px] tracking-[1.25px] text-[#496458]">
                GOOD TO KNOW &nbsp; / &nbsp; 09
              </p>
              <h2
                id="faqs-heading"
                className="font-bold text-[32px] leading-[36px] tracking-[-1.2px] md:text-[46px] md:leading-[50px] md:tracking-[-1.886px] text-[#103e2d]"
              >
                Questions? We’re here to help.
              </h2>
            </div>
            <p className="font-normal text-[15px] leading-[23px] text-[#496458]">
              A few things to know about insurance and vehicle care with LiteFi.
            </p>
          </div>

          {/* Accordion list */}
          <div className="flex-1 w-full border-t border-b border-[#d9e7dc] divide-y divide-[#d9e7dc]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`transition-colors duration-150 ${
                    isOpen ? 'bg-[#f5f9f3]' : 'bg-white'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-[15px] min-h-[53px] px-[12px] py-[11px] text-left cursor-pointer hover:bg-[#f5f9f3]/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#103e2d]"
                    >
                      <span className="font-bold text-[14px] leading-[21px] md:text-[16px] md:leading-[24px] text-[#103e2d]">
                        {item.question}
                      </span>
                      <span
                        className={`rounded-[8px] p-[6px] shrink-0 transition-colors ${
                          isOpen ? 'bg-[#b5fe81]' : 'bg-[#e6ffd4]'
                        }`}
                      >
                        <img
                          alt=""
                          aria-hidden="true"
                          src={isOpen ? '/assets/icon-minus.svg' : '/assets/icon-plus.svg'}
                          className="size-[15px]"
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="px-[12px] pb-[13px]"
                  >
                    <p className="font-normal text-[14px] leading-[21px] text-[#496458]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
