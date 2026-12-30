import React, { useEffect, useState } from 'react';
import { ExternalLink, Play, X } from 'lucide-react';

export interface VideoItem {
  id: string;
  title: string;
  category: string;
  description: string;
  thumbnail: string;
  embedUrl: string;
  watchUrl: string;
}

export const VideoCard: React.FC<{ video: VideoItem }> = ({ video }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand bg-white card-hover">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative aspect-[4/3] w-full overflow-hidden bg-midnight text-left"
          aria-label={`Play video: ${video.title}`}
        >
          <img
            src={video.thumbnail}
            alt={video.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105 group-hover:opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/55 via-transparent to-transparent" />
          <span className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-terracotta/95 text-white shadow-lg transition duration-300 group-hover:scale-110 group-hover:bg-terracotta-dark">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </button>
        <div className="flex flex-1 flex-col p-5">
          <span className="mb-2 inline-flex w-fit rounded-full bg-petrol-soft px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-petrol">
            {video.category}
          </span>
          <h3 className="font-display text-lg font-semibold leading-snug text-ink">
            {video.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
            {video.description}
          </p>
          <div className="mt-4 flex items-center justify-between border-t border-sand/80 pt-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta transition hover:text-terracotta-dark"
            >
              <Play className="h-3.5 w-3.5 fill-current" /> Watch video
            </button>
            <a
              href={video.watchUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted transition hover:text-petrol"
            >
              YouTube <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-midnight shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                  {video.category}
                </p>
                <h4 className="font-display text-base font-medium sm:text-lg">{video.title}</h4>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close video"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-terracotta"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={video.embedUrl}
                title={video.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
