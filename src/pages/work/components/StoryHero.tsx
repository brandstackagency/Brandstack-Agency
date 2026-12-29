import type { Project } from '@/data/projects';
import { readableAccent, getBrandGradient } from '@/data/projects';
import type { BrandStory } from '@/data/stories';

interface StoryHeroProps {
  project: Project;
  story: BrandStory;
  logo: string;
}

export default function StoryHero({ project, story, logo }: StoryHeroProps) {
  const color = project.color;
  const accent = readableAccent(color);
  const gradient = getBrandGradient(project);
  const stops = project.gradient ?? [color, color];
  const wordmark = project.title.split(' ')[0];

  return (
    <section className="relative min-h-[88vh] flex items-end overflow-hidden">
      {/* Cover */}
      <img
        src={project.coverImage || project.image}
        alt={`${project.title} cover`}
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,8,12,0.50) 0%, rgba(8,8,12,0.58) 42%, rgba(8,8,12,0.97) 100%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-70"
        style={{ background: `linear-gradient(125deg, ${stops[0]}40 0%, transparent 48%, ${stops[1]}30 100%)` }}
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-10 pt-32 pb-14 md:pb-20">
        {/* Service tags */}
        {story.services.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {story.services.map((s) => (
              <span
                key={s}
                className="text-[10px] md:text-[11px] font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full border text-white"
                style={{ background: `${color}22`, borderColor: `${color}66` }}
              >
                {s}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-col md:flex-row md:items-end gap-6 md:gap-10">
          {/* Brand logo leads */}
          <div
            className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-white flex items-center justify-center p-4 flex-shrink-0 border border-white/20"
          >
            {logo ? (
              <img
                src={logo}
                alt={`${project.title} logo`}
                className="max-w-full max-h-full object-contain"
              />
            ) : (
              <span
                className="font-editorial font-black text-2xl md:text-3xl text-center leading-none"
                style={{ color: accent }}
              >
                {wordmark}
              </span>
            )}
          </div>

          <div className="min-w-0">
            <p
              className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] mb-3"
            >
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: gradient, WebkitBackgroundClip: 'text' }}
              >
                {story.eyebrow}
              </span>
            </p>
            <h1 className="font-editorial font-black text-white leading-[0.95] text-4xl md:text-6xl lg:text-7xl">
              {project.title}
            </h1>
            <p className="text-white/75 text-lg md:text-xl mt-4 max-w-2xl leading-relaxed">
              {story.intro}
            </p>
          </div>
        </div>

        {/* Meta row */}
        {story.meta.length > 0 && (
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6 border-t border-white/10 pt-6">
            {story.meta.map((m) => (
              <div key={m.label}>
                <p className="text-white/40 text-[10px] md:text-[11px] uppercase tracking-widest mb-1">
                  {m.label}
                </p>
                <p className="text-white font-semibold text-sm md:text-base">{m.value}</p>
              </div>
            ))}
          </div>
        )}

        {/* Social + figure verification links */}
        {(story.socials?.length || story.website || story.verificationUrl) && (
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {story.socials && story.socials.length > 0
              ? story.socials.map((s) => (
                  <a
                    key={s.url}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-transform duration-300 hover:scale-105 whitespace-nowrap cursor-pointer"
                    style={{ background: accent, color: '#0C0B11' }}
                  >
                    <i className={`${s.icon} text-base`}></i>
                    {s.label}
                  </a>
                ))
              : story.website && (
                  <a
                    href={story.website}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-transform duration-300 hover:scale-105 whitespace-nowrap cursor-pointer"
                    style={{ background: accent, color: '#0C0B11' }}
                  >
                    <i className="ri-global-line text-base"></i>
                    {story.website.replace(/^https?:\/\//, '')}
                  </a>
                )}
            {story.verificationUrl && (
              <a
                href={story.verificationUrl}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border transition-colors duration-300 hover:bg-white/10 whitespace-nowrap cursor-pointer"
                style={{ borderColor: `${color}66`, color: '#ffffff' }}
              >
                <i className="ri-shield-check-line text-base"></i>
                Confirm the figures
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}