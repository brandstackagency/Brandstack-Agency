import { useEffect, useRef, useState } from 'react';
import type { Project } from '@/data/projects';
import { readableAccent, getBrandGradient } from '@/data/projects';
import type { BrandStory } from '@/data/stories';
import ScrollReveal from '@/components/feature/ScrollReveal';
import StoryChapters from './StoryChapters';
import ChapterIndex from './ChapterIndex';
import ChapterMenu from './ChapterMenu';

interface StoryArticleProps {
  project: Project;
  story: BrandStory;
}

export default function StoryArticle({ project, story }: StoryArticleProps) {
  const color = readableAccent(project.color);
  const rawColor = project.color;
  const gradient = getBrandGradient(project);
  const stops = project.gradient ?? [rawColor, rawColor];
  const metrics = story.results.length ? story.results : project.metrics;

  const first = story.sections[0];
  const hasTeaser = Boolean(first && first.body.length > 1);
  const teaser = hasTeaser && first ? first.body[0] : '';
  const sections = story.sections.map((section, i) =>
    i === 0 && hasTeaser ? { ...section, body: section.body.slice(1) } : section,
  );

  const [active, setActive] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  const registerRef = (index: number, el: HTMLElement | null) => {
    sectionRefs.current[index] = el;
  };

  const jumpTo = (index: number) => {
    const el = sectionRefs.current[index];
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const onScroll = () => {
      let current = 0;
      sectionRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= 160) current = i;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sections.length]);

  const chapters = sections.map((s) => s.heading);

  return (
    <>
      {/* The numbers */}
      <section
        className="relative border-y border-white/[0.06] overflow-hidden"
        style={{ background: `linear-gradient(180deg, ${stops[0]}16 0%, ${stops[1]}0D 55%, transparent 100%)` }}
      >
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-14 md:py-20">
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-9">
              <span className="w-8 h-px" style={{ backgroundImage: gradient }} />
              <span
                className="text-xs font-bold uppercase tracking-[0.25em] bg-clip-text text-transparent"
                style={{ backgroundImage: gradient, WebkitBackgroundClip: 'text' }}
              >
                By the Numbers
              </span>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {metrics.map((m, i) => (
              <ScrollReveal key={m.label} className="h-full" delay={i * 90}>
                <div className="relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 md:p-6">
                  <span
                    className="absolute top-0 left-0 h-[3px] w-10 rounded-full"
                    style={{ backgroundImage: gradient }}
                  ></span>
                  <div
                    className={`font-editorial font-black leading-tight mb-3 bg-clip-text text-transparent ${
                      m.value.length > 7 ? 'text-2xl md:text-3xl' : 'text-3xl md:text-5xl'
                    }`}
                    style={{ backgroundImage: gradient, WebkitBackgroundClip: 'text' }}
                  >
                    {m.value}
                  </div>
                  <div className="text-white/45 text-[11px] md:text-xs uppercase tracking-wider leading-snug">
                    {m.label}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {project.slug === 'bobl' && (
            <ScrollReveal delay={metrics.length * 90}>
              <figure className="mt-8 md:mt-10">
                <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white p-2 md:p-3">
                  <img
                    src="https://storage.helloreaddy.io/project_files/36bc3db0-4578-4b5d-9aaa-bca6fb64e784/b942645e-0677-4544-9fcc-2a8cbaaa4def_compressed_Screenshot-2026-10-12-081414.webp"
                    alt="BOBL proof of concept, users, Bobls and posts during the pilot period"
                    className="w-full h-auto block rounded-xl"
                  />
                </div>
                <figcaption className="mt-3 flex items-center gap-2 text-white/45 text-xs md:text-[13px] leading-snug">
                  <i className="ri-line-chart-line flex-shrink-0" style={{ color }}></i>
                  Proof of Concept, pilot period activity across users, Bobls and posts.
                </figcaption>
              </figure>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Editorial lead */}
      {hasTeaser && (
        <section className="max-w-3xl mx-auto px-6 md:px-10 pt-16 md:pt-24">
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-7">
              <span className="w-8 h-px" style={{ backgroundImage: gradient }} />
              <span
                className="text-xs font-bold uppercase tracking-[0.25em] bg-clip-text text-transparent"
                style={{ backgroundImage: gradient, WebkitBackgroundClip: 'text' }}
              >
                The Story
              </span>
            </div>
            <div className="relative pl-6 md:pl-8">
              <span
                className="absolute left-0 top-1 bottom-1 w-[3px] rounded-full"
                style={{ backgroundImage: gradient }}
              ></span>
              <p className="text-white/80 text-lg md:text-2xl leading-[1.7]">{teaser}</p>
            </div>
          </ScrollReveal>
        </section>
      )}

      {/* Full story, two-column reading view */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 pt-14 md:pt-20 pb-16 md:pb-24">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px" style={{ backgroundImage: gradient }} />
            <span
              className="text-xs font-bold uppercase tracking-[0.25em] bg-clip-text text-transparent"
              style={{ backgroundImage: gradient, WebkitBackgroundClip: 'text' }}
            >
              The Full Story
            </span>
          </div>
          <h2 className="font-editorial font-black text-white text-2xl md:text-4xl leading-tight mb-10 md:mb-14">
            {story.sections.length} chapters, start to finish
          </h2>
        </ScrollReveal>

        <ChapterMenu chapters={chapters} active={active} onJump={jumpTo} color={color} />

        <div className="lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12 xl:gap-20">
          <ChapterIndex chapters={chapters} active={active} onJump={jumpTo} color={color} />
          <div>
            <StoryChapters sections={sections} color={color} gradient={gradient} registerRef={registerRef} />
          </div>
        </div>

        {story.verificationUrl && (
          <p className="text-white/45 text-xs md:text-[13px] leading-relaxed mt-10">
            You can confirm the reported figures at{' '}
            <a
              href={story.verificationUrl}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="font-semibold underline underline-offset-2 hover:opacity-80 cursor-pointer"
              style={{ color }}
            >
              {story.verificationUrl.replace(/^https?:\/\//, '')}
            </a>
          </p>
        )}
      </section>
    </>
  );
}