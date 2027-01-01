import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

interface BrandLogoProps {
  /** 'header' renders 52px tall on mobile, 64px on desktop.
   *  'footer' sits inside a crisp white rounded panel for contrast on night violet. */
  variant?: 'header' | 'footer';
}

export function BrandLogo({ variant = 'header' }: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);

  const showImage = Boolean(siteConfig.logoSrc) && !imageError;

  const sizeClasses =
    variant === 'header'
      ? 'h-[56px] md:h-[76px] w-auto'
      : 'h-[72px] w-auto';

  const content = showImage ? (
    <img
      src={siteConfig.logoSrc!}
      alt={siteConfig.brandName}
      width={786}
      height={464}
      onError={() => setImageError(true)}
      className={`${sizeClasses} object-contain block`}
    />
  ) : (
    <span
      className={`font-bold tracking-tight text-[#491974] whitespace-nowrap leading-none flex items-center ${
        variant === 'header'
          ? 'text-[1.5rem] md:text-[1.75rem] h-[52px] md:h-[64px]'
          : 'text-[1.5rem] h-[44px]'
      }`}
    >
      {siteConfig.brandName}
    </span>
  );

  if (variant === 'footer') {
    return (
      <span className="inline-flex items-center justify-center bg-white rounded-[16px] px-4 py-2.5">
        {content}
      </span>
    );
  }

  return <span className="inline-flex items-center shrink-0">{content}</span>;
}
