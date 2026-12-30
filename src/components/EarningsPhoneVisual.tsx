export function EarningsPhoneVisual() {
  return (
    <div
      className="relative w-[132px] h-[148px] sm:w-[154px] sm:h-[166px] shrink-0 select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Ambient emerald + gold aura behind phone */}
      <div
        className="absolute inset-1 rounded-full blur-2xl opacity-60"
        style={{
          background:
            'radial-gradient(circle at 60% 45%, rgba(67, 224, 120, 0.35), rgba(242, 198, 78, 0.25) 45%, transparent 72%)',
        }}
      />

      {/* Twinkling gold sparkles */}
      <svg
        viewBox="0 0 24 24"
        className="absolute -top-2 left-2 w-4 h-4 text-[#ffe38a] animate-twinkle"
      >
        <path
          fill="currentColor"
          d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="absolute bottom-2 left-0 w-3 h-3 text-[#ffe38a] animate-twinkle"
        style={{ animationDelay: '1.1s' }}
      >
        <path
          fill="currentColor"
          d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="absolute top-12 -right-2 w-3.5 h-3.5 text-[#fff2b8] animate-twinkle"
        style={{ animationDelay: '0.6s' }}
      >
        <path
          fill="currentColor"
          d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z"
        />
      </svg>

      {/* Tilted Smartphone Body */}
      <div className="absolute inset-0 flex items-center justify-center animate-phone-float">
        <div
          className="relative w-[92px] h-[142px] sm:w-[104px] sm:h-[158px] rounded-[16px] p-[3.5px] shadow-[0_18px_36px_rgba(0,0,0,0.78)]"
          style={{
            transform: 'rotate(11deg) perspective(460px) rotateY(-14deg)',
            background:
              'linear-gradient(145deg, #526791 0%, #1d2842 40%, #0e1628 70%, #8ea4cc 100%)',
          }}
        >
          {/* Phone screen */}
          <div
            className="relative w-full h-full rounded-[13px] overflow-hidden flex flex-col justify-between p-2.5"
            style={{
              background:
                'linear-gradient(180deg, #1b2848 0%, #0c1428 52%, #081022 100%)',
            }}
          >
            {/* Screen diagonal glass sheen */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(125deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.02) 34%, transparent 35%)',
              }}
            />

            {/* Top notch & header */}
            <div className="relative flex items-center justify-between">
              <div className="flex flex-col gap-[2px]">
                <span className="w-2.5 h-[1.5px] bg-slate-300/60 rounded-full" />
                <span className="w-1.5 h-[1.5px] bg-slate-300/60 rounded-full" />
              </div>
              <div className="w-6 h-1 rounded-full bg-slate-950/90" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#e6bf52]/80" />
            </div>

            {/* Balance display */}
            <div className="relative text-center my-1">
              <div className="text-[7px] sm:text-[7.5px] font-medium tracking-wide text-slate-300/85">
                Earning Balance
              </div>
              <div className="font-display text-[17px] sm:text-[19px] font-extrabold leading-tight tabular-nums text-gold-bright drop-shadow-[0_2px_6px_rgba(232,190,62,0.45)]">
                $45.20
              </div>
            </div>

            {/* Mini app task rows */}
            <div className="relative space-y-1.5 pb-1">
              <div className="flex items-center justify-between px-1.5 py-1 rounded bg-white/[0.05] border border-white/[0.06]">
                <span className="w-2.5 h-2.5 rounded-[3px] bg-amber-400/90 shrink-0" />
                <span className="w-8 h-1 rounded-full bg-slate-300/35" />
                <span className="w-3.5 h-1.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center justify-between px-1.5 py-1 rounded bg-white/[0.05] border border-white/[0.06]">
                <span className="w-2.5 h-2.5 rounded-[3px] bg-sky-400/90 shrink-0" />
                <span className="w-7 h-1 rounded-full bg-slate-300/35" />
                <span className="w-3.5 h-1.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center justify-between px-1.5 py-1 rounded bg-white/[0.05] border border-white/[0.06]">
                <span className="w-2.5 h-2.5 rounded-[3px] bg-emerald-400/90 shrink-0" />
                <span className="w-9 h-1 rounded-full bg-slate-300/35" />
                <span className="w-3.5 h-1.5 rounded-full bg-amber-400/80" />
              </div>
            </div>

            {/* Home bar */}
            <div className="relative mx-auto w-9 h-[2.5px] rounded-full bg-slate-200/30" />
          </div>
        </div>
      </div>

      {/* Glowing Green Rising Trend Arrow */}
      <svg
        viewBox="0 0 120 74"
        fill="none"
        className="absolute bottom-2 left-0 w-[126px] sm:w-[144px] h-auto drop-shadow-[0_4px_12px_rgba(34,197,94,0.65)] pointer-events-none"
      >
        <defs>
          <linearGradient id="trend-grad" x1="6" y1="68" x2="112" y2="12" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#16a34a" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#4ade80" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#a7f3d0" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          d="M8 62L28 45L42 54L68 31L80 38L109 14"
          stroke="url(#trend-grad)"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M95 12H112V28"
          stroke="#86efac"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Floating 3D Gold Coin - Left */}
      <div className="absolute top-3 -left-2 w-8 h-8 sm:w-9 sm:h-9 animate-coin-1">
        <GoldCoinSvg />
      </div>

      {/* Floating 3D Gold Coin - Bottom Right */}
      <div className="absolute bottom-1 right-0 w-9 h-9 sm:w-10 sm:h-10 animate-coin-2">
        <GoldCoinSvg tilted />
      </div>

      {/* Floating 3D Gold Coin - Top Right tiny */}
      <div className="absolute top-0 right-1 w-5 h-5 animate-coin-3 opacity-90">
        <GoldCoinSvg />
      </div>
    </div>
  );
}

function GoldCoinSvg({ tilted = false }: { tilted?: boolean }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className="w-full h-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)]"
      style={{ transform: tilted ? 'rotate(-14deg)' : 'rotate(10deg)' }}
    >
      <defs>
        <linearGradient id={`coin-edge-${tilted ? 't' : 'n'}`} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff4bc" />
          <stop offset="45%" stopColor="#e6b437" />
          <stop offset="100%" stopColor="#8c5c0d" />
        </linearGradient>
        <linearGradient id={`coin-face-${tilted ? 't' : 'n'}`} x1="6" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff0a6" />
          <stop offset="50%" stopColor="#eab93f" />
          <stop offset="100%" stopColor="#ba821b" />
        </linearGradient>
      </defs>
      <ellipse cx="21" cy="21" rx="16.5" ry="15.5" fill="#7c4f0a" />
      <ellipse cx="19.5" cy="19.5" rx="16.5" ry="15.5" fill={`url(#coin-edge-${tilted ? 't' : 'n'})`} />
      <ellipse cx="19.5" cy="19.5" rx="12.5" ry="11.6" fill={`url(#coin-face-${tilted ? 't' : 'n'})`} stroke="#8e6011" strokeWidth="1" />
      <text
        x="19.5"
        y="24"
        textAnchor="middle"
        fill="#6f4706"
        fontSize="14"
        fontWeight="800"
        fontFamily="Outfit, sans-serif"
      >
        $
      </text>
    </svg>
  );
}
