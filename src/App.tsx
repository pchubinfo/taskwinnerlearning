/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { BadgeCheck, ShieldCheck, Star, Zap } from 'lucide-react';
import { APP_CONFIG } from './config/appConfig';
import {
  formatCountdownMinutes,
  formatMinutesSince,
  getCompletedWithdrawalsCount,
  getMsUntilNextHour,
  getTotalPaidCents,
  getWithdrawalForHour,
} from './utils/payoutSchedule';
import {
  AndroidIcon,
  DesktopPcIcon,
  TaskWinnerLogo,
} from './components/TaskWinnerLogo';
import { EarningsPhoneVisual } from './components/EarningsPhoneVisual';
import { PaymentLogos } from './components/PaymentLogos';
import { CommentSection } from './components/CommentSection';
import { WebPlatformModal } from './components/WebPlatformModal';
import { DownloadToast, type DownloadToastState } from './components/DownloadToast';

const AMBIENT_PARTICLES = [
  { left: '8%', top: '36%', size: 3, delay: '0s', duration: '9s' },
  { left: '19%', top: '58%', size: 2.5, delay: '1.8s', duration: '11s' },
  { left: '29%', top: '24%', size: 2, delay: '3.2s', duration: '10s' },
  { left: '72%', top: '28%', size: 3, delay: '1.1s', duration: '9.5s' },
  { left: '84%', top: '52%', size: 2.5, delay: '2.6s', duration: '12s' },
  { left: '91%', top: '76%', size: 2, delay: '0.7s', duration: '10.5s' },
  { left: '14%', top: '82%', size: 2.5, delay: '4.0s', duration: '11.5s' },
  { left: '62%', top: '70%', size: 2, delay: '2.1s', duration: '9.8s' },
];

function useCountUpCents(targetCents: number, durationMs = 750) {
  const [valueCents, setValueCents] = useState(targetCents);
  const prevTargetRef = useRef(targetCents);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || prevTargetRef.current === targetCents) {
      setValueCents(targetCents);
      prevTargetRef.current = targetCents;
      return;
    }

    const startValue = prevTargetRef.current;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValueCents(Math.round(startValue + (targetCents - startValue) * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    prevTargetRef.current = targetCents;
    return () => cancelAnimationFrame(frameId);
  }, [targetCents, durationMs]);

  return valueCents;
}

export default function App() {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [completedCount, setCompletedCount] = useState(() =>
    getCompletedWithdrawalsCount()
  );
  const [payoutFlashKey, setPayoutFlashKey] = useState(0);
  const [webModalOpen, setWebModalOpen] = useState(false);
  const [downloadState, setDownloadState] = useState<DownloadToastState>({
    status: 'idle',
  });
  const dismissTimerRef = useRef<number | null>(null);

  const totalPaidTargetCents = getTotalPaidCents(nowMs);
  const paidCents = useCountUpCents(totalPaidTargetCents);
  const paidFormatted = `$${(paidCents / 100).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
  const activeWithdrawal =
    completedCount > 0 ? getWithdrawalForHour(completedCount) : null;
  const timeAgoLabel = activeWithdrawal
    ? formatMinutesSince(activeWithdrawal.timestampMs, nowMs)
    : '';
  const nextInLabel = formatCountdownMinutes(getMsUntilNextHour(nowMs));

  // Schedule exact rollover at the top of every hour (1/hr = 24/day, unlimited)
  useEffect(() => {
    let rolloverTimer = 0;

    const scheduleNextHour = () => {
      const delay = getMsUntilNextHour(Date.now()) + 150;
      rolloverTimer = window.setTimeout(() => {
        const current = Date.now();
        setNowMs(current);
        setCompletedCount(getCompletedWithdrawalsCount(current));
        setPayoutFlashKey((k) => k + 1);
        scheduleNextHour();
      }, delay);
    };

    scheduleNextHour();

    // Refresh countdown / "Xm ago" label every 30s and catch up if tab slept past an hour
    const syncTimer = window.setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      setCompletedCount((prev) => {
        const next = getCompletedWithdrawalsCount(current);
        if (next !== prev) {
          setPayoutFlashKey((k) => k + 1);
        }
        return next;
      });
    }, 30000);

    return () => {
      window.clearTimeout(rolloverTimer);
      window.clearInterval(syncTimer);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (dismissTimerRef.current) {
        window.clearTimeout(dismissTimerRef.current);
      }
    };
  }, []);

  const scheduleDismiss = (ms: number) => {
    if (dismissTimerRef.current) {
      window.clearTimeout(dismissTimerRef.current);
    }
    dismissTimerRef.current = window.setTimeout(() => {
      setDownloadState({ status: 'idle' });
    }, ms);
  };

  const handleDownloadApk = () => {
    setDownloadState({
      status: 'started',
      fileName: APP_CONFIG.apkFileName,
      size: APP_CONFIG.apkSize,
    });
    scheduleDismiss(5200);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden flex flex-col justify-between bg-[#050814] text-slate-100">
      {/* Layered Deep Navy + Ambient Gold Atmospheric Background */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 85% 48% at 50% 8%, rgba(28, 42, 82, 0.72) 0%, rgba(10, 17, 40, 0.92) 48%, #040712 100%)',
          }}
        />
        {/* Subtle warm gold halo around hero CTAs */}
        <div
          className="absolute top-[22%] left-1/2 -translate-x-1/2 w-[560px] max-w-[95vw] h-[340px] rounded-full blur-[90px] opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(232, 185, 62, 0.34) 0%, rgba(184, 134, 40, 0.1) 50%, transparent 75%)',
          }}
        />
        {/* Subtle lower emerald-blue depth glow */}
        <div
          className="absolute top-[48%] right-[-8%] w-[380px] h-[320px] rounded-full blur-[110px] opacity-25"
          style={{
            background:
              'radial-gradient(circle, rgba(52, 211, 153, 0.28) 0%, rgba(30, 58, 138, 0.18) 55%, transparent 78%)',
          }}
        />
        {/* Subtle gold warmth behind bottom payment logos */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] max-w-full h-[200px] blur-[80px] opacity-30"
          style={{
            background:
              'radial-gradient(ellipse at 50% 100%, rgba(226, 177, 68, 0.32) 0%, transparent 72%)',
          }}
        />

        {/* Floating golden dust motes */}
        {AMBIENT_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#ffe699] animate-dust"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
              boxShadow: '0 0 8px rgba(255, 224, 128, 0.7)',
            }}
          />
        ))}
      </div>

      {/* Top Navigation Bar */}
      <header className="relative z-10 w-full">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 h-[68px] sm:h-[74px] flex items-center justify-between gap-4">
          <a
            href="#top"
            className="inline-flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2cf68] rounded-xl"
          >
            <TaskWinnerLogo
              size={42}
              className="transition-transform duration-200 group-hover:scale-105"
            />
            <span className="font-display text-[22px] sm:text-[26px] font-bold tracking-tight text-gold-metallic whitespace-nowrap">
              {APP_CONFIG.brandName}
            </span>
          </a>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141926]/85 border border-[#d6b25e]/45 shadow-[0_4px_14px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,235,175,0.18)] whitespace-nowrap shrink-0">
            <Star className="w-3.5 h-3.5 text-[#f2cf68] fill-[#f2cf68] shrink-0" />
            <span className="text-[12px] sm:text-[13px] font-semibold text-[#f3e3b2]">
              Verified Platform
            </span>
          </div>
        </div>

        {/* Signature Horizontal Gold Shimmer Divider */}
        <div className="relative w-full h-[1px] bg-gradient-to-r from-transparent via-[#9b7a32]/55 to-transparent overflow-hidden">
          <div
            className="mx-auto max-w-[820px] h-full animate-shimmer-line"
            style={{
              background:
                'linear-gradient(90deg, transparent 5%, rgba(255,232,148,0.85) 38%, rgba(255,244,196,0.95) 50%, rgba(255,232,148,0.7) 64%, transparent 95%)',
              boxShadow: '0 0 12px rgba(247, 213, 108, 0.7)',
            }}
          />
        </div>
      </header>

      {/* Main Content */}
      <main
        id="top"
        className="relative z-10 flex-1 w-full max-w-[820px] mx-auto px-4 sm:px-6 pt-9 sm:pt-12 pb-10 flex flex-col items-center"
      >
        {/* Hero Headline */}
        <h1
          className="animate-rise-in text-center font-display font-bold leading-[1.12] tracking-[-0.02em] text-gold-metallic drop-shadow-[0_6px_22px_rgba(226,185,84,0.22)]"
          style={{
            fontSize: 'clamp(2.15rem, 6.4vw, 3.65rem)',
            textWrap: 'balance',
            animationDelay: '40ms',
          }}
        >
          Download Apps &amp;
          <br />
          Start Earning Today
        </h1>

        {/* 3 Trust Badges Row */}
        <div
          className="animate-rise-in mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          style={{ animationDelay: '120ms' }}
        >
          <div className="pill-trust inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl whitespace-nowrap">
            <ShieldCheck className="w-4 h-4 text-[#f5d576] shrink-0" />
            <span className="text-[12px] sm:text-[13.5px] font-medium text-slate-100">
              Trusted App
            </span>
          </div>

          <div className="pill-trust inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl whitespace-nowrap">
            <Zap className="w-4 h-4 text-[#f5d576] fill-[#f5d576] shrink-0" />
            <span className="text-[12px] sm:text-[13.5px] font-medium text-slate-100">
              Today Earning
            </span>
          </div>

          <div className="pill-trust inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl whitespace-nowrap">
            <BadgeCheck className="w-4 h-4 text-[#f5d576] shrink-0" />
            <span className="text-[12px] sm:text-[13.5px] font-medium text-slate-100">
              Verified Earning
            </span>
          </div>
        </div>

        {/* Action Buttons Stack */}
        <div
          className="animate-rise-in mt-7 sm:mt-8 w-full max-w-[540px] flex flex-col gap-4"
          style={{ animationDelay: '200ms' }}
        >
          {/* PRIMARY CTA: Gold Metallic APK Download Button */}
          <div className="relative group animate-cta-primary">
            {/* Breathing golden halo aura behind button */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1.5 rounded-[20px] blur-xl animate-gold-aura"
              style={{
                background:
                  'linear-gradient(90deg, rgba(232,185,62,0.34), rgba(255,235,140,0.6), rgba(217,158,38,0.34))',
              }}
            />

            {/* Corner sparkle flare */}
            <svg
              viewBox="0 0 36 36"
              className="pointer-events-none absolute -top-3.5 -right-2.5 w-9 h-9 text-[#fff6c8] z-20 animate-flare drop-shadow-[0_0_10px_rgba(255,232,140,0.95)]"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="M18 0L20.4 14.2L36 18L20.4 21.8L18 36L15.6 21.8L0 18L15.6 14.2L18 0Z"
              />
            </svg>

            <a
              href={APP_CONFIG.apkUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleDownloadApk}
              className="btn-gold-outer block relative z-10 w-full rounded-[15px] p-[3px] cursor-pointer transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:scale-[1.012] active:translate-y-0 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff1b5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050814]"
            >
              <div className="btn-gold-inner relative overflow-hidden rounded-[12px] px-4 sm:px-6 py-3 sm:py-3.5 flex items-center justify-center sm:justify-start gap-3.5 sm:gap-5">
                {/* Light sweep shimmer */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/65 to-transparent animate-shimmer"
                />

                <AndroidIcon className="w-8 h-9 sm:w-9 sm:h-10 text-[#181b20] shrink-0 drop-shadow-[0_1px_0_rgba(255,255,255,0.45)] animate-android-hop" />

                <div className="text-left min-w-0">
                  <div className="font-display text-[17px] sm:text-[21px] font-extrabold tracking-wide text-[#14171f] leading-tight">
                    DOWNLOAD FOR ANDROID (APK)
                  </div>
                  <div className="text-[11px] sm:text-[12.5px] font-semibold text-[#232018]/90 mt-0.5 leading-snug">
                    Earn Bonus {APP_CONFIG.installBonus} on Install • {APP_CONFIG.apkSize} • Free Safe Download
                  </div>
                </div>
              </div>
            </a>
          </div>

          {/* SECONDARY CTA: Deep Navy Gold-Rimmed Web Platform Button */}
          <div className="relative group animate-cta-secondary">
            {/* Soft breathing blue-gold aura behind web button */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-[19px] blur-lg animate-navy-aura"
              style={{
                background:
                  'linear-gradient(90deg, rgba(230,191,82,0.28), rgba(96,165,250,0.28), rgba(230,191,82,0.28))',
              }}
            />

            <a
              href={APP_CONFIG.webPlatformUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-navy-outer block relative z-10 w-full rounded-[15px] p-[2.5px] cursor-pointer transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:scale-[1.012] active:translate-y-0 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2cf68] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050814]"
            >
              <div className="btn-navy-inner relative overflow-hidden rounded-[12.5px] px-4 sm:px-6 py-3 sm:py-3.5 flex items-center justify-center sm:justify-start gap-3.5 sm:gap-5">
                {/* Delayed subtle metallic shimmer */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#ffe9a0]/32 to-transparent animate-shimmer-delayed"
                />

                <DesktopPcIcon className="w-10 h-9 sm:w-11 sm:h-10 shrink-0 animate-pc-pulse" />

                <div className="text-left min-w-0">
                  <div className="font-display text-[17px] sm:text-[21px] font-extrabold tracking-wide text-[#fff7e2] leading-tight">
                    VISIT FOR WEB
                  </div>
                  <div className="text-[11px] sm:text-[12.5px] font-medium text-slate-300/90 mt-0.5 leading-snug">
                    Web Platform • Earn on PC &amp; Mobile • Sync Account
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Security & Payout Guarantee Note */}
        <div
          className="animate-rise-in mt-5 text-center max-w-[520px]"
          style={{ animationDelay: '280ms' }}
        >
          <p className="text-[11.5px] sm:text-[12.5px] text-slate-200/90 leading-relaxed flex items-center justify-center flex-wrap gap-x-1.5 gap-y-0.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#f2cf68] inline shrink-0" />
            <span>
              Secured by McAfee &amp; Play Protect • Instant Withdrawal •
            </span>
          </p>
          <p className="text-[11.5px] sm:text-[12.5px] text-slate-300/85 mt-0.5">
            bKash, Nagad, Crypto, PayPal supported
          </p>
        </div>

        {/* Total Paid + Live Withdrawal Banner Card */}
        <section
          aria-label="Live payout statistics"
          className="animate-rise-in relative mt-7 sm:mt-9 w-full rounded-[16px] card-glass-stats px-4 sm:px-7 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-2 overflow-visible"
          style={{ animationDelay: '340ms' }}
        >
          {/* Ambient golden bottom edge glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px left-8 right-24 h-[1px]"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(242,207,104,0.45), transparent)',
            }}
          />

          <div className="relative z-10 w-full sm:w-auto text-center sm:text-left min-w-0">
            <div className="font-display font-bold leading-tight text-white flex flex-wrap items-baseline justify-center sm:justify-start gap-x-2">
              <span className="text-[18px] sm:text-[23px] font-semibold text-slate-100">
                Total Paid to Users:
              </span>
              <span
                key={payoutFlashKey}
                className={`text-[24px] sm:text-[31px] font-extrabold tabular-nums text-gold-bright drop-shadow-[0_2px_14px_rgba(232,190,62,0.32)] inline-block ${
                  payoutFlashKey > 0 ? 'animate-payout-flash' : ''
                }`}
              >
                {paidFormatted}
              </span>
            </div>

            {/* Live Hourly Withdrawal Ticker ($5–$10, 1 per hour / 24 per day) */}
            <div className="mt-3.5 inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-lg bg-[#0d241c]/90 border border-emerald-500/45 shadow-[0_0_16px_rgba(16,185,129,0.16)] max-w-full">
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="animate-live-beacon absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>

              {activeWithdrawal ? (
                <span
                  key={activeWithdrawal.hourIndex}
                  className="animate-ticker-in text-[12px] sm:text-[13px] font-medium text-slate-100 truncate"
                >
                  <span className="text-emerald-400 font-semibold">Live:</span>{' '}
                  User{' '}
                  <span className="text-white font-semibold">
                    {activeWithdrawal.user}
                  </span>{' '}
                  just withdrew{' '}
                  <span className="text-[#f7e29a] font-semibold tabular-nums">
                    {activeWithdrawal.amountFormatted}
                  </span>
                  <span className="text-slate-300/75 text-[11px] sm:text-[12px]">
                    {' '}· {timeAgoLabel}
                  </span>
                </span>
              ) : (
                <span className="animate-ticker-in text-[12px] sm:text-[13px] font-medium text-slate-100 truncate">
                  <span className="text-emerald-400 font-semibold">Live:</span>{' '}
                  Starting at{' '}
                  <span className="text-[#f7e29a] font-semibold tabular-nums">
                    $0.00
                  </span>
                  <span className="text-slate-300/75 text-[11px] sm:text-[12px]">
                    {' '}· Next withdrawal in {nextInLabel}
                  </span>
                </span>
              )}
            </div>
          </div>

          {/* Animated Smartphone & Coins Visual */}
          <div className="relative z-10 sm:-my-9 sm:-mr-2 shrink-0">
            <EarningsPhoneVisual />
          </div>
        </section>

        {/* Community Like & Comment Box (replaces the 3 step cards) */}
        <CommentSection />
      </main>

      {/* Bottom Trust & Payment Providers Footer */}
      <footer
        className="animate-rise-in relative z-10 w-full pb-8 sm:pb-10 pt-4 px-4 sm:px-6"
        style={{ animationDelay: '650ms' }}
      >
        <div className="max-w-[820px] mx-auto flex flex-col items-center">
          <p className="text-center text-[13.5px] sm:text-[15px] font-medium text-slate-200/90 tracking-wide">
            Browse hundreds of daily earning tasks inside the app
          </p>

          <div
            className="w-full max-w-[680px] h-[1px] mt-4 mb-6"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(230,191,82,0.45) 50%, transparent 100%)',
            }}
          />

          <PaymentLogos />
        </div>
      </footer>

      {/* Interactive Web Platform Preview Modal */}
      <WebPlatformModal
        open={webModalOpen}
        onClose={() => setWebModalOpen(false)}
        onDownloadApk={handleDownloadApk}
      />

      {/* APK Download Status Toast */}
      <DownloadToast
        state={downloadState}
        onDismiss={() => setDownloadState({ status: 'idle' })}
      />
    </div>
  );
}
