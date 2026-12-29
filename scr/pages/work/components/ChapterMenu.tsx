import { useEffect, useState } from 'react';

interface ChapterMenuProps {
  chapters: string[];
  active: number;
  onJump: (index: number) => void;
  color: string;
}

export default function ChapterMenu({ chapters, active, onJump, color }: ChapterMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (chapters.length === 0) return null;

  const handleSelect = (index: number) => {
    setOpen(false);
    onJump(index);
  };

  return (
    <div className="lg:hidden sticky top-16 z-40 -mx-6 md:-mx-10 px-6 md:px-10 py-3 bg-[#0C0B11]/95 backdrop-blur-md border-b border-white/[0.08] mb-8">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="flex items-center justify-between w-full gap-3 rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-3 cursor-pointer"
      >
        <span className="flex items-center gap-3 min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] flex-shrink-0" style={{ color }}>
            Contents
          </span>
          <span className="text-[13px] text-white/70 truncate">
            <span className="tabular-nums font-bold" style={{ color }}>
              {String(active + 1).padStart(2, '0')}
            </span>
            <span className="text-white/30 mx-1.5">/</span>
            {chapters[active]}
          </span>
        </span>
        <i
          className={`ri-arrow-down-s-line text-lg text-white/50 flex-shrink-0 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        ></i>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Chapters"
          className="absolute left-6 right-6 md:left-10 md:right-10 mt-2 flex flex-col rounded-xl border border-white/[0.1] bg-[#131118] p-2 max-h-[60vh] overflow-y-auto"
        >
          {chapters.map((chapter, i) => {
            const isActive = active === i;
            return (
              <li key={chapter}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => handleSelect(i)}
                  className={`flex items-start gap-3 w-full rounded-lg px-3 py-2.5 text-left cursor-pointer ${
                    isActive ? 'bg-white/[0.06]' : 'hover:bg-white/[0.04]'
                  }`}
                >
                  <span
                    className="font-editorial font-bold text-xs tabular-nums pt-[3px] flex-shrink-0"
                    style={{ color: isActive ? color : 'rgba(255,255,255,0.3)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-[13px] leading-snug ${
                      isActive ? 'text-white font-semibold' : 'text-white/55'
                    }`}
                  >
                    {chapter}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}