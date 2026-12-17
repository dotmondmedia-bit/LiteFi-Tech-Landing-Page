import { useEffect, useRef } from 'react';
import { MODAL_DESTINATIONS, type ModalDestination } from '../data/landingData';

interface IntegrationPlaceholderModalProps {
  destination: ModalDestination | null;
  onClose: () => void;
}

export function IntegrationPlaceholderModal({
  destination,
  onClose,
}: IntegrationPlaceholderModalProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!destination) return;
    buttonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [destination, onClose]);

  if (!destination) return null;

  const content = MODAL_DESTINATIONS[destination];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#092d21]/60 p-4 backdrop-blur-[2px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-[330px] rounded-[14px] bg-white p-[22px] shadow-2xl border border-[#dde8df] flex flex-col gap-[13px]">
        <p className="font-bold text-[11px] leading-normal text-[#496458] tracking-[0.6px]">
          {content.eyebrow}
        </p>

        <h2
          id="modal-title"
          className="font-bold text-[24px] leading-normal text-[#103e2d]"
        >
          {content.title}
        </h2>

        <p
          id="modal-description"
          className="font-normal text-[14px] leading-[21px] text-[#496458]"
        >
          {content.description}
        </p>

        <button
          ref={buttonRef}
          type="button"
          onClick={onClose}
          className="w-full rounded-[8px] bg-[#b5fe81] hover:bg-[#a6f66e] px-[12px] py-[10px] text-left font-bold text-[14px] leading-normal text-[#103e2d] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103e2d]"
        >
          {content.ctaLabel}
        </button>
      </div>
    </div>
  );
}
