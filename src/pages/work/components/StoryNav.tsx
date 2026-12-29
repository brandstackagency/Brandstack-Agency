import { useEffect, useState } from 'react';

interface StoryNavProps {
  color: string;
  gradient?: string;
  onBack: () => void;
}

export default function StoryNav({ color, gradient, onBack }: StoryNavProps) {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? (el.scrollTop / total) * 100 : 0);
      setScrolled(el.scrollTop > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-[60] bg-white/[0.06]">
        <div
          className="h-full transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%`, background: gradient ?? color }}
        />
      </div>

      <header
        className={`fixed top-1 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#0C0B11]/90 backdrop-blur-md border-b border-white/[0.06]' : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between h-16">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-semibold text-white/60 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <i className="ri-arrow-left-line text-lg"></i>
            All Work
          </button>
          <span className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.25em] text-white/40">
            Brandstack Case Study
          </span>
        </div>
      </header>
    </>
  );
}