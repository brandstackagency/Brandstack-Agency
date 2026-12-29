import { useEffect } from 'react';

export interface LightboxItem {
  src: string;
  caption?: string;
}

interface StoryLightboxProps {
  items: LightboxItem[];
  index: number;
  color: string;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function StoryLightbox({
  items,
  index,
  color,
  onClose,
  onNavigate,
}: StoryLightboxProps) {
  const current = items[index];
  const hasMany = items.length > 1;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && hasMany) onNavigate((index + 1) % items.length);
      if (e.key === 'ArrowLeft' && hasMany) onNavigate((index - 1 + items.length) % items.length);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [index, items.length, hasMany, onClose, onNavigate]);

  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/92 backdrop-blur-md p-4 md:p-10 animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      {/* Close */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image"
        className="absolute top-5 right-5 md:top-7 md:right-7 w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer z-10"
      >
        <i className="ri-close-line text-xl"></i>
      </button>

      {/* Prev / Next */}
      {hasMany && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((index - 1 + items.length) % items.length);
            }}
            className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 flex items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer z-10"
          >
            <i className="ri-arrow-left-s-line text-2xl"></i>
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((index + 1) % items.length);
            }}
            className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 flex items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer z-10"
          >
            <i className="ri-arrow-right-s-line text-2xl"></i>
          </button>
        </>
      )}

      <figure
        className="relative max-w-5xl w-full flex flex-col items-center animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={current.src}
          alt={current.caption || 'Story image'}
          className="max-h-[74vh] w-auto max-w-full object-contain rounded-xl border border-white/10"
        />
        <figcaption className="mt-5 flex flex-col items-center gap-2 text-center px-4">
          {current.caption && (
            <p className="text-white/85 text-sm md:text-base leading-snug max-w-2xl">
              {current.caption}
            </p>
          )}
          {hasMany && (
            <span
              className="text-[11px] font-semibold uppercase tracking-[0.2em]"
              style={{ color }}
            >
              {index + 1} / {items.length}
            </span>
          )}
        </figcaption>
      </figure>
    </div>
  );
}