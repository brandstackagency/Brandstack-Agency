interface ChapterIndexProps {
  chapters: string[];
  active: number;
  onJump: (index: number) => void;
  color: string;
}

export default function ChapterIndex({ chapters, active, onJump, color }: ChapterIndexProps) {
  if (chapters.length === 0) return null;

  return (
    <aside className="hidden lg:block">
      <nav aria-label="Chapters" className="sticky top-24">
        <span className="flex items-center gap-2 mb-5">
          <span className="w-5 h-px" style={{ background: color }}></span>
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/40">
            Contents
          </span>
        </span>
        <ul className="flex flex-col border-l border-white/[0.08]">
          {chapters.map((chapter, i) => {
            const isActive = active === i;
            return (
              <li key={chapter}>
                <button
                  type="button"
                  onClick={() => onJump(i)}
                  className="group relative flex items-start gap-3 w-full rounded-r-lg py-2.5 pl-4 pr-3 text-left cursor-pointer"
                >
                  <span
                    className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full transition-opacity duration-300"
                    style={{ background: color, opacity: isActive ? 1 : 0 }}
                  ></span>
                  <span
                    className="font-editorial font-bold text-xs tabular-nums pt-[3px] flex-shrink-0 transition-colors duration-300"
                    style={{ color: isActive ? color : 'rgba(255,255,255,0.3)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-[13px] leading-snug transition-colors duration-300 ${
                      isActive ? 'text-white font-semibold' : 'text-white/45 group-hover:text-white/80'
                    }`}
                  >
                    {chapter}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}