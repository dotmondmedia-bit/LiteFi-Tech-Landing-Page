import type { ReactNode } from 'react';

interface ActionButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  icon?: 'diag' | 'down' | 'arrow' | 'none';
  onClick?: () => void;
  href?: string;
  fullWidthMobile?: boolean;
  className?: string;
  ariaLabel?: string;
}

const ICON_MAP: Record<Exclude<NonNullable<ActionButtonProps['icon']>, 'none'>, string> = {
  diag: '/assets/icon-arrow-diag.svg',
  arrow: '/assets/icon-arrow-diag-15.svg',
  down: '/assets/icon-chevron-down-light.svg',
};

export function ActionButton({
  children,
  variant = 'primary',
  icon = 'none',
  onClick,
  href,
  fullWidthMobile = false,
  className = '',
  ariaLabel,
}: ActionButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-[10px] rounded-[8px] font-bold text-[14px] leading-[21px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2';

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#b5fe81] text-[#103e2d] hover:bg-[#a6f66e] active:bg-[#97ed5b] px-[17px] py-[12px] focus-visible:outline-[#b5fe81]'
      : 'border border-[#6d9684] text-white hover:bg-white/10 active:bg-white/15 px-[17px] py-[12px] focus-visible:outline-[#b5fe81]';

  const widthClasses = fullWidthMobile ? 'w-full sm:w-auto' : '';
  const combinedClasses = `${baseClasses} ${variantClasses} ${widthClasses} ${className}`.trim();

  const iconEl =
    icon !== 'none' ? (
      <img
        alt=""
        aria-hidden="true"
        src={ICON_MAP[icon]}
        className={icon === 'arrow' ? 'size-[15px] shrink-0' : 'size-[16px] shrink-0'}
      />
    ) : null;

  if (href) {
    return (
      <a href={href} onClick={onClick} aria-label={ariaLabel} className={combinedClasses}>
        <span className="whitespace-nowrap">{children}</span>
        {iconEl}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={combinedClasses}
    >
      <span className="whitespace-nowrap">{children}</span>
      {iconEl}
    </button>
  );
}
