import { useState } from 'react';
import type { StorySection, StoryImage } from '@/data/stories';
import ScrollReveal from '@/components/feature/ScrollReveal';
import StoryLightbox from './StoryLightbox';
import StoryVideoGrid from './StoryVideoGrid';

interface StoryChaptersProps {
  sections: StorySection[];
  color: string;
  gradient?: string;
  registerRef: (index: number, el: HTMLElement | null) => void;
}

export default function StoryChapters({ sections, color, gradient, registerRef }: StoryChaptersProps) {
  const [lightbox, setLightbox] = useState<{ images: StoryImage[]; index: number } | null>(null);

  return (
    <>
      <div>
        {sections.map((section, i) => {
          const images = section.images ?? [];
          const videos = section.videos ?? [];
          const hasImages = images.length > 0;
          const singleImage = images.length === 1;
          const manyImages = images.length >= 3;

          return (
            <ScrollReveal key={section.heading} delay={Math.min(i, 3) * 60} threshold={0.03}>
              <article
                ref={(el) => registerRef(i, el)}
                className="scroll-mt-24 pb-12 md:pb-16 mb-12 md:mb-16 border-b border-white/[0.08] last:border-b-0 last:mb-0 last:pb-0"
              >
                {/* Header */}
                <header className="mb-6 md:mb-7">
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="font-editorial font-black text-sm md:text-base tabular-nums leading-none bg-clip-text text-transparent"
                      style={{ backgroundImage: gradient ?? color, WebkitBackgroundClip: 'text' }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="h-px flex-1 bg-white/[0.08]" />
                  </div>
                  <h2 className="font-editorial font-black text-white text-2xl md:text-4xl leading-tight">
                    {section.heading}
                  </h2>
                  {section.kicker && (
                    <p className="text-white/35 text-[11px] md:text-xs font-semibold uppercase tracking-[0.2em] mt-2.5">
                      {section.kicker}
                    </p>
                  )}
                </header>

                {/* Body */}
                <div className="space-y-5 max-w-2xl">
                  {section.body.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? 'text-white/75 text-[17px] md:text-lg leading-[1.9]'
                          : 'text-white/55 text-base md:text-[17px] leading-[1.9]'
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Images */}
                {hasImages && (
                  <div
                    className={
                      singleImage
                        ? 'mt-8 max-w-2xl'
                        : manyImages
                          ? 'mt-8 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl'
                          : 'mt-8 grid grid-cols-2 gap-4 md:gap-6 max-w-3xl'
                    }
                  >
                    {images.map((img, idx) => (
                      <figure key={idx}>
                        <button
                          type="button"
                          onClick={() => setLightbox({ images, index: idx })}
                          className={`relative block w-full rounded-2xl overflow-hidden border border-white/[0.08] bg-white/[0.03] cursor-pointer ${
                            singleImage ? '' : 'aspect-[4/5]'
                          }`}
                        >
                          <img
                            src={img.src}
                            alt={img.caption || `${section.heading} visual ${idx + 1}`}
                            className={
                              singleImage
                                ? 'w-full h-auto block'
                                : 'absolute inset-0 w-full h-full object-cover object-top block'
                            }
                          />
                        </button>
                        {img.caption && (
                          <figcaption className="flex items-start gap-2 mt-3 text-white/40 text-xs md:text-[13px] leading-snug">
                            <i
                              className="ri-camera-line text-sm mt-[1px] flex-shrink-0"
                              style={{ color }}
                            ></i>
                            <span>{img.caption}</span>
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                )}

                {/* Videos */}
                {videos.length > 0 && (
                  <div className="mt-9">
                    <div className="flex items-center gap-2 mb-4">
                      <i className="ri-play-circle-line text-base" style={{ color }}></i>
                      <span
                        className="text-[11px] font-bold uppercase tracking-[0.2em]"
                        style={{ color }}
                      >
                        Watch the work
                      </span>
                    </div>
                    <StoryVideoGrid videos={videos} color={color} />
                  </div>
                )}

                {/* Quote */}
                {section.quote && (
                  <blockquote className="relative mt-9 pl-6 md:pl-8 max-w-2xl">
                    <span
                      className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full"
                      style={{ backgroundImage: gradient ?? color }}
                    ></span>
                    <p className="font-editorial italic text-white/85 text-lg md:text-2xl leading-[1.6]">
                      &ldquo;{section.quote}&rdquo;
                    </p>
                  </blockquote>
                )}
              </article>
            </ScrollReveal>
          );
        })}
      </div>

      {lightbox && (
        <StoryLightbox
          items={lightbox.images}
          index={lightbox.index}
          color={color}
          onClose={() => setLightbox(null)}
          onNavigate={(idx) => setLightbox({ images: lightbox.images, index: idx })}
        />
      )}
    </>
  );
}