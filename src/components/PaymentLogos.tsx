export function PaymentLogos() {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:gap-x-9 opacity-90"
      aria-label="Supported payout methods: bKash, Nagad, PayPal, Bitcoin, and VISA"
    >
      {/* bKash */}
      <div className="inline-flex items-center gap-1.5 text-[#c8a962] hover:text-[#f2d680] transition-colors duration-200 select-none">
        <span className="text-[17px] sm:text-[18px] font-semibold tracking-tight font-body">
          bKash
        </span>
        <svg viewBox="0 0 28 24" fill="currentColor" className="w-6 h-5 -mt-0.5" aria-hidden="true">
          <path d="M2 2L14 11L9 20L2 2Z" opacity="0.92" />
          <path d="M14 11L26 7L16 14L14 11Z" opacity="0.72" />
          <path d="M9 20L16 14L20 19L9 20Z" opacity="0.82" />
          <path d="M14 11L22 3L19 10L14 11Z" opacity="0.6" />
        </svg>
      </div>

      {/* Nagad (নগদ) */}
      <div className="inline-flex items-center gap-1.5 text-[#c8a962] hover:text-[#f2d680] transition-colors duration-200 select-none">
        <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6" aria-hidden="true">
          <circle cx="14" cy="14" r="10.5" stroke="currentColor" strokeWidth="2.4" opacity="0.9" />
          <path
            d="M14 4C18.5 7 19.8 11.5 17 15.5C15.2 18 11.2 18.2 9.6 15.6C8.2 13.4 9.5 10.6 12.2 10.2C14.1 10 15.4 11.3 15 13"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="18.8" cy="7.2" r="1.8" fill="currentColor" />
        </svg>
        <span
          className="text-[19px] sm:text-[20px] font-bold leading-none"
          style={{ fontFamily: 'var(--font-bengali)' }}
        >
          নগদ
        </span>
      </div>

      {/* PayPal */}
      <div className="inline-flex items-center gap-1.5 text-[#c8a962] hover:text-[#f2d680] transition-colors duration-200 select-none">
        <svg viewBox="0 0 22 26" fill="currentColor" className="w-4 h-5" aria-hidden="true">
          <path d="M6.2 2H15.1C18.5 2 20.3 3.9 19.7 7.3C19.1 10.8 16.5 12.8 12.9 12.8H10.1L8.9 20H4L6.2 2Z" opacity="0.92" />
          <path d="M9.4 7.5H16.8C19.6 7.5 21 9.1 20.5 12C20 14.9 17.8 16.7 14.8 16.7H12.5L11.5 23H7.2L9.4 7.5Z" opacity="0.62" />
        </svg>
        <span className="font-display italic text-[17px] sm:text-[18px] font-extrabold tracking-tight">
          PayPal
        </span>
      </div>

      {/* Bitcoin */}
      <div className="inline-flex items-center gap-1.5 text-[#c8a962] hover:text-[#f2d680] transition-colors duration-200 select-none">
        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-current text-[#070b18] text-[12px] font-extrabold leading-none">
          ₿
        </span>
        <span className="font-display text-[17px] sm:text-[18px] font-bold tracking-tight">
          Bitcoin
        </span>
      </div>

      {/* VISA */}
      <div className="inline-flex items-center text-[#c8a962] hover:text-[#f2d680] transition-colors duration-200 select-none">
        <span className="font-display italic text-[19px] sm:text-[21px] font-extrabold tracking-wider">
          VISA
        </span>
      </div>
    </div>
  );
}
