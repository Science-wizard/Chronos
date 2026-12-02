interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: number;
}

export function Logo({ className = "", showWordmark = true, size = 32 }: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="chronos-mark" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B8CF7" />
            <stop offset="1" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="18" fill="#18181B" />
        <circle cx="32" cy="32" r="19" stroke="url(#chronos-mark)" strokeWidth="3.5" />
        <path d="M32 18v14l9 5.5" stroke="#FAFAFA" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="32" cy="32" r="2.5" fill="#8B8CF7" />
        <path d="M32 13v3M51 32h-3M32 51v-3M13 32h3" stroke="#8B8CF7" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
      </svg>
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className="text-[15px] font-semibold tracking-[0.08em] text-text-primary">CHRONOS</span>
          <span className="text-[10px] tracking-wide text-text-secondary mt-0.5 hidden sm:block">Time, engineered</span>
        </div>
      )}
    </div>
  );
}
