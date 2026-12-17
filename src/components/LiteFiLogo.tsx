interface LiteFiLogoProps {
  variant?: 'dark' | 'lime';
  size?: 'header-desktop' | 'header-mobile' | 'footer-desktop' | 'footer-mobile';
  onClick?: () => void;
}

const SIZE_CLASSES: Record<NonNullable<LiteFiLogoProps['size']>, string> = {
  'header-desktop': 'h-[37.767px] w-[150px]',
  'header-mobile': 'h-[28.2px] w-[112px]',
  'footer-desktop': 'h-[37.515px] w-[149px]',
  'footer-mobile': 'h-[30.717px] w-[122px]',
};

const TEXT_SIZE_CLASSES: Record<NonNullable<LiteFiLogoProps['size']>, string> = {
  'header-desktop': 'text-[19.856px]',
  'header-mobile': 'text-[14.826px]',
  'footer-desktop': 'text-[19.723px]',
  'footer-mobile': 'text-[16.147px]',
};

export function LiteFiLogo({
  variant = 'dark',
  size = 'header-desktop',
  onClick,
}: LiteFiLogoProps) {
  const markSrc =
    variant === 'lime'
      ? '/assets/litefi-mark-lime.svg'
      : '/assets/litefi-mark-dark.svg';

  const content = (
    <span className={`relative block overflow-hidden shrink-0 ${SIZE_CLASSES[size]}`}>
      <span className="absolute inset-[0_74.25%_0.01%_0]">
        <img
          alt=""
          aria-hidden="true"
          className="block size-full max-w-none"
          src={markSrc}
        />
      </span>
      <span
        className={`absolute inset-[17.36%_34.69%_19.4%_29.66%] font-bold leading-normal text-[#103e2d] text-left whitespace-nowrap ${TEXT_SIZE_CLASSES[size]}`}
      >
        LiteFi
      </span>
      <span
        className={`absolute inset-[17.36%_0_19.4%_65.78%] font-normal leading-normal text-[#103e2d] text-left whitespace-pre ${TEXT_SIZE_CLASSES[size]}`}
      >
        {' Tech'}
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="LiteFi Tech — scroll to top"
        className="cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103e2d]"
      >
        {content}
      </button>
    );
  }

  return content;
}
