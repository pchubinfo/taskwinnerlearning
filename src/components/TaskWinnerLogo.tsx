import { useState } from 'react';
import { APP_CONFIG } from '../config/appConfig';

interface TaskWinnerLogoProps {
  size?: number;
  className?: string;
}

export function TaskWinnerLogo({ size = 44, className = '' }: TaskWinnerLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (APP_CONFIG.logoImageUrl && !imgFailed) {
    return (
      <img
        src={APP_CONFIG.logoImageUrl}
        alt={`${APP_CONFIG.brandName} logo`}
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`rounded-xl object-cover shadow-[0_6px_18px_rgba(0,0,0,0.55)] ring-1 ring-[#e2bd56]/40 ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-[12px] shrink-0 overflow-hidden shadow-[0_8px_22px_rgba(0,0,0,0.65),0_0_16px_rgba(122,165,255,0.16)] ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="tw-rim" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8bb6ff" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#2c3e66" stopOpacity="0.7" />
            <stop offset="82%" stopColor="#c59c44" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ffe394" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="tw-bg" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1e2a45" />
            <stop offset="52%" stopColor="#0f172b" />
            <stop offset="100%" stopColor="#080d1a" />
          </linearGradient>
          <linearGradient id="tw-check" x1="12" y1="26" x2="36" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#a7ccff" />
            <stop offset="55%" stopColor="#6ea0f5" />
            <stop offset="100%" stopColor="#4169be" />
          </linearGradient>
          <linearGradient id="tw-arrow" x1="22" y1="44" x2="51" y2="15" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffe394" />
            <stop offset="48%" stopColor="#e9bd4e" />
            <stop offset="100%" stopColor="#fff2be" />
          </linearGradient>
        </defs>

        <rect x="1.5" y="1.5" width="61" height="61" rx="14" fill="url(#tw-bg)" stroke="url(#tw-rim)" strokeWidth="2.2" />
        <path
          d="M12 10C22 10 38 11 52 16V14C52 9.58 48.42 6 44 6H20C15.58 6 12 9.58 12 14V10Z"
          fill="white"
          fillOpacity="0.09"
        />
        {/* Check stroke in cool metallic silver-blue */}
        <path
          d="M14 34.5L24.5 44.5L47 19"
          stroke="url(#tw-check)"
          strokeWidth="6.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Rising gold arrow highlight */}
        <path
          d="M23.5 45.5L47.5 18.5"
          stroke="url(#tw-arrow)"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M34.5 17.5H49V32"
          stroke="url(#tw-arrow)"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function AndroidIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 38" fill="none" className={className} aria-hidden="true">
      <path d="M11.6 8.2L9.2 4.3" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M24.4 8.2L26.8 4.3" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path
        d="M9.5 14.8C9.5 10.1 13.3 6.8 18 6.8C22.7 6.8 26.5 10.1 26.5 14.8H9.5Z"
        fill="currentColor"
      />
      <circle cx="14.5" cy="11.6" r="1.15" fill="#e9c14b" />
      <circle cx="21.5" cy="11.6" r="1.15" fill="#e9c14b" />
      <rect x="9.5" y="16.4" width="17" height="13.2" rx="2.4" fill="currentColor" />
      <rect x="4.5" y="16.4" width="3.6" height="10.2" rx="1.8" fill="currentColor" />
      <rect x="27.9" y="16.4" width="3.6" height="10.2" rx="1.8" fill="currentColor" />
      <rect x="13" y="29" width="3.8" height="6.2" rx="1.9" fill="currentColor" />
      <rect x="19.2" y="29" width="3.8" height="6.2" rx="1.9" fill="currentColor" />
    </svg>
  );
}

export function DesktopPcIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 38" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="pc-gold" x1="0" y1="0" x2="40" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff3b5" />
          <stop offset="55%" stopColor="#e5be57" />
          <stop offset="100%" stopColor="#b98628" />
        </linearGradient>
      </defs>
      {/* Monitor frame */}
      <rect x="2" y="6" width="27" height="20" rx="2.6" stroke="url(#pc-gold)" strokeWidth="2.4" fill="#0d172e" />
      <rect x="5" y="9" width="21" height="13.5" rx="1" fill="#18294d" />
      <path d="M5 18L11 12L17 16L26 9.5V22.5H5V18Z" fill="#e5be57" fillOpacity="0.22" />
      {/* Monitor stand */}
      <path d="M12.5 26L11 31H20L18.5 26" fill="url(#pc-gold)" />
      <rect x="7.5" y="31" width="16" height="2.4" rx="1.2" fill="url(#pc-gold)" />
      {/* Keyboard bar */}
      <rect x="5" y="34.5" width="21" height="2" rx="1" fill="#f7e29a" fillOpacity="0.85" />
      {/* Tower */}
      <rect x="31.5" y="4" width="10.5" height="29" rx="2" stroke="url(#pc-gold)" strokeWidth="2.2" fill="#0d172e" />
      <line x1="34.2" y1="9" x2="39.2" y2="9" stroke="#f7e29a" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="34.2" y1="13" x2="39.2" y2="13" stroke="#f7e29a" strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
      <circle cx="36.7" cy="25" r="1.7" fill="#f7e29a" />
    </svg>
  );
}
