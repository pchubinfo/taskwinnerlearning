import { CheckCircle2, Download, Info, X } from 'lucide-react';

export type DownloadToastState =
  | { status: 'idle' }
  | { status: 'checking' }
  | { status: 'started'; fileName: string; size: string }
  | { status: 'pending-file'; fileName: string; path: string };

interface DownloadToastProps {
  state: DownloadToastState;
  onDismiss: () => void;
}

export function DownloadToast({ state, onDismiss }: DownloadToastProps) {
  if (state.status === 'idle') return null;

  return (
    <div
      className="fixed bottom-5 inset-x-4 z-50 flex justify-center pointer-events-none"
      role="status"
      aria-live="polite"
    >
      <div className="pointer-events-auto relative w-full max-w-md rounded-2xl card-glass-stats p-4 overflow-hidden animate-ticker-in">
        <div
          className="absolute top-0 inset-x-0 h-[2px]"
          style={{
            background:
              state.status === 'started'
                ? 'linear-gradient(90deg, transparent, #4ade80, #f7d56c, transparent)'
                : 'linear-gradient(90deg, transparent, #f7d56c, transparent)',
          }}
        />

        <div className="flex items-start gap-3">
          <div className="mt-0.5 shrink-0">
            {state.status === 'checking' && (
              <Download className="w-5 h-5 text-[#f2cf68] animate-pulse" />
            )}
            {state.status === 'started' && (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            )}
            {state.status === 'pending-file' && (
              <Info className="w-5 h-5 text-[#f2cf68]" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            {state.status === 'checking' && (
              <>
                <div className="text-sm font-semibold text-white">
                  Preparing secure download…
                </div>
                <p className="text-xs text-slate-300/80 mt-0.5">
                  Checking the latest verified Android package.
                </p>
              </>
            )}

            {state.status === 'started' && (
              <>
                <div className="text-sm font-semibold text-white">
                  Opening {state.fileName} download ({state.size})
                </div>
                <p className="text-xs text-slate-300/85 mt-0.5">
                  Download started in a new tab. Tap the APK file after downloading to install on Android.
                </p>
                <div className="mt-2.5 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-[#e2ae39] via-[#fff0a6] to-emerald-400 animate-progress-glide" />
                </div>
              </>
            )}

            {state.status === 'pending-file' && (
              <>
                <div className="text-sm font-semibold text-white">
                  APK download link is ready
                </div>
                <p className="text-xs text-slate-300/85 mt-0.5 leading-relaxed">
                  Your official <span className="text-[#f7d56c] font-medium">{state.fileName}</span> file has not been uploaded yet. Once added to{' '}
                  <span className="font-mono text-[11px] text-slate-200">{state.path}</span>, this button will download it instantly.
                </p>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
