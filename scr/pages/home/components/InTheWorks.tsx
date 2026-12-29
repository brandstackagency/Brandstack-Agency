import { useNavigate } from 'react-router-dom';
import ScrollReveal from '@/components/feature/ScrollReveal';
import { getAllProjects } from '@/data/projects';

export default function InTheWorks() {
  const navigate = useNavigate();
  const upcoming = getAllProjects().filter((p) => p.comingSoon).slice(0, 6);

  if (upcoming.length === 0) return null;

  return (
    <section className="relative bg-[#0C0B11] overflow-hidden py-16 md:py-20">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 lg:px-16">
        <ScrollReveal direction="up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.12] bg-white/[0.04] text-white/60 text-[10px] font-semibold uppercase tracking-[0.18em]">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse" />
                  Coming Soon
                </span>
              </div>
              <h2 className="font-editorial font-black text-white text-2xl md:text-4xl leading-tight">
                In the Works
              </h2>
              <p className="text-white/40 text-sm md:text-base mt-2 max-w-xl leading-relaxed">
                New brand stories we&apos;re building right now, and a hint of what&apos;s landing next.
              </p>
            </div>
            <button
              onClick={() => navigate('/projects')}
              className="hidden sm:flex items-center gap-2 text-white/40 text-sm font-semibold hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              See the full list <i className="ri-arrow-right-line" />
            </button>
          </div>
        </ScrollReveal>

        <div className="flex gap-4 overflow-x-auto pb-2 -mx-6 px-6 md:mx-0 md:px-0 snap-x snap-mandatory">
          {upcoming.map((project, i) => (
            <ScrollReveal
              key={project.slug}
              direction="up"
              delay={i * 80}
              className="flex-shrink-0 w-[220px] md:w-[248px] snap-start"
            >
              <button
                onClick={() => navigate(`/work/${project.slug}`)}
                className="group w-full h-full text-left rounded-2xl overflow-hidden border border-white/[0.06] bg-white/[0.02] hover:border-white/[0.14] transition-all duration-300 cursor-pointer"
              >
                <div className="relative h-28 w-full overflow-hidden">
                  <img
                    src={project.coverImage || project.image}
                    alt={`${project.title}: ${project.tagline}`}
                    title={`${project.title} ${project.category}`}
                    className="w-full h-full object-cover object-top opacity-60 group-hover:opacity-85 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <span
                    className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-white text-[10px] font-semibold"
                    style={{
                      background: `${project.color}50`,
                      backdropFilter: 'blur(8px)',
                      borderColor: `${project.color}80`,
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-pulse" />
                    Coming Soon
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">
                    {project.category}
                  </p>
                  <h3 className="font-editorial font-black text-white text-base mb-1.5 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-white/50 text-xs leading-relaxed line-clamp-2">
                    {project.teaser || project.tagline}
                  </p>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>

        <div className="flex sm:hidden justify-center mt-8">
          <button
            onClick={() => navigate('/projects')}
            className="px-6 py-3 rounded-full border border-white/10 text-white/50 text-sm font-semibold hover:text-white hover:border-white/25 transition-all whitespace-nowrap cursor-pointer"
          >
            See the full list
          </button>
        </div>
      </div>
    </section>
  );
}