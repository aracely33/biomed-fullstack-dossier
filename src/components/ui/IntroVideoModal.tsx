import { useEffect } from 'react';
import { X, Video } from 'lucide-react';
import type { IntroVideoConfig } from '../../types/dossier';

interface IntroVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: IntroVideoConfig;
}

export function IntroVideoModal({ isOpen, onClose, config }: IntroVideoModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-video-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h3 id="intro-video-title" className="text-base font-bold text-slate-900">
              {config.modalTitle}
            </h3>
            <p className="text-xs text-slate-500">{config.modalSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="aspect-video w-full bg-slate-950">
          {config.embedUrl ? (
            <iframe
              src={config.embedUrl}
              title={config.modalTitle}
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <VideoPlaceholder note={config.placeholderNote} duration={config.durationBadge} />
          )}
        </div>
      </div>
    </div>
  );
}

function VideoPlaceholder({ note, duration }: { note?: string; duration: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center text-slate-300">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-teal-500/40 bg-teal-500/10 text-teal-400">
        <Video className="h-6 w-6" />
      </div>
      <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-0.5 font-mono text-xs text-teal-400">
        INTRO_PITCH // {duration}
      </span>
      <p className="max-w-md text-xs leading-relaxed text-slate-400 sm:text-sm">{note}</p>
    </div>
  );
}
