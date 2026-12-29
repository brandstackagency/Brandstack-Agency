import { useNavigate } from 'react-router-dom';
import type { Project } from '@/data/projects';
import { readableAccent, getBrandGradient } from '@/data/projects';
import ScrollReveal from '@/components/feature/ScrollReveal';

interface StoryComingSoonProps {
  project: Project;
}

export default function StoryComingSoon({ project }: StoryComingSoonProps) {
  const navigate = useNavigate();
  const gradient = getBrandGradient(project);
  const color = readableAccent(project.color);

  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-[52vh] min-h-[400px] overflow-hidden">
        <img
          src={project.coverImage || project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, #0C0B11 8%, rgba(12,11,17,0.62) 55%, rgba(12,11,17,0.4) 100%)',
          }}
        />
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ background: gradient }} />
        <div className="relative z-10 h-full max-w-5xl mx-auto px-6 md:px-10 flex flex-col justify-end pb-12 md:pb-16">
          <div className="inline-flex items-center gap-2 mb-5 self-start rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 backdrop-blur">
            <i className="ri-time-line text-sm" style={{ color }}></i>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/85">
              Coming Soon
            </span>
          </div>
          <p className="text-[11px] md:text-xs uppercase tracking-[0.25em] text-white/50 mb-3">
            {project.category}
          </p>
          <h1
            className="font-editorial font-black text-white leading-none"
            style={{ fontSize: 'clamp(2.4rem, 7vw, 5.5rem)' }}
          >
            {project.title}
          </h1>
          <p className="text-white/60 text-base md:text-lg mt-4 max-w-xl leading-relaxed">
            {project.tagline}
          </p>
        </div>
      </section>

      {/* Placeholder */}
      <section className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-28 text-center">
        <ScrollReveal>
          <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] mb-7">
            <i className="ri-tools-line text-2xl" style={{ color }}></i>
          </div>
          <h2 className="font-editorial font-black text-white text-2xl md:text-4xl mb-5 leading-tight">
            Still working on it
          </h2>
          <p className="text-white/50 text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-3">
            We&apos;re putting the full {project.title} brand story together right now. More
            details are landing in a few days, so check back soon.
          </p>
          <p className="text-white/35 text-sm mb-9">
            In the meantime, we&apos;d love to hear about your project.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-white font-bold rounded-full hover:opacity-90 transition-all duration-300 whitespace-nowrap cursor-pointer"
              style={{ background: gradient }}
            >
              Start a Conversation
              <i className="ri-arrow-right-line"></i>
            </button>
            <button
              onClick={() => navigate('/projects')}
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/15 text-white/70 font-semibold rounded-full hover:border-white/40 hover:text-white transition-all duration-300 whitespace-nowrap cursor-pointer"
            >
              <i className="ri-arrow-left-line"></i>
              Back to Projects
            </button>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}