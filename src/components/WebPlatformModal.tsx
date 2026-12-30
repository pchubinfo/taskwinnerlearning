import { useEffect } from 'react';
import { X, ArrowUpRight, Smartphone, Clock, ShieldCheck } from 'lucide-react';
import { APP_CONFIG, SAMPLE_TASKS } from '../config/appConfig';
import { TaskWinnerLogo } from './TaskWinnerLogo';

interface WebPlatformModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadApk: () => void;
}

export function WebPlatformModal({ open, onClose, onDownloadApk }: WebPlatformModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#03050d]/80 backdrop-blur-sm animate-ticker-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="web-platform-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl card-glass-stats p-5 sm:p-6 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="absolute top-0 inset-x-0 h-[2px] opacity-80"
          style={{
            background:
              'linear-gradient(90deg, transparent, #f6d774 30%, #fff0b3 50%, #f6d774 70%, transparent)',
          }}
        />

        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <TaskWinnerLogo size={38} />
            <div>
              <h2
                id="web-platform-title"
                className="font-display text-lg font-bold text-gold-bright leading-tight"
              >
                {APP_CONFIG.brandName} Web Preview
              </h2>
              <p className="text-xs text-slate-300/80">
                Sample daily tasks synced across PC &amp; Android
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close web platform preview"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2cf68]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5 mb-5">
          {SAMPLE_TASKS.map((task) => (
            <div
              key={task.title}
              className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl bg-white/[0.035] border border-white/[0.09] hover:border-[#e6bf52]/40 transition-colors"
            >
              <div className="min-w-0">
                <div className="text-sm font-semibold text-slate-100 truncate">
                  {task.title}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                  <span>{task.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {task.time}
                  </span>
                </div>
              </div>
              <div className="font-display text-sm font-bold tabular-nums text-gold-bright shrink-0">
                {task.reward}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onDownloadApk();
            }}
            className="btn-gold-outer rounded-xl p-[2px] flex-1 cursor-pointer transition-transform duration-150 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe394]"
          >
            <span className="btn-gold-inner rounded-[10px] py-2.5 px-4 flex items-center justify-center gap-2 text-[#121620] text-sm font-bold">
              <Smartphone className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap">Get Android APK</span>
            </span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200 bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2cf68]"
          >
            <span>Back to Page</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-[#e6bf52] shrink-0" />
          <span>Full web sign-in activates once your live domain URL is connected</span>
        </div>
      </div>
    </div>
  );
}
