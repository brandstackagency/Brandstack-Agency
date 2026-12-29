import { useNavigate } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { getAllProjects } from '@/data/projects';

export default function ProjectsPage() {
  const navigate = useNavigate();
  const allProjects = getAllProjects();
  const projects = allProjects
    .filter((p) => !p.comingSoon)
    .sort((a, b) => a.title.localeCompare(b.title));
  const comingSoonProjects = allProjects.filter((p) => p.comingSoon);

  const openStory = (slug: string) => navigate(`/work/${slug}`);

  return (
    <div className="min-h-screen bg-[#0C0B11]">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-44 md:pt-48 pb-12 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,58,237,0.22) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-8 lg:px-16 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-px bg-[#7C3AED]" />
            <span className="text-[#7C3AED] text-xs font-semibold uppercase tracking-[0.2em]">
              Our Work
            </span>
            <div className="w-10 h-px bg-[#7C3AED]" />
          </div>
          <h1
            className="font-editorial font-black text-white mb-6 leading-none"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)' }}
          >
            Projects That{' '}
            <span
              className="italic"
              style={{
                background: 'linear-gradient(135deg, #a855f7 0%, #7C3AED 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Move Markets
            </span>
          </h1>
          <p className="text-white/50 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
            Every brand we build is a strategic weapon. Here&apos;s proof.
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="pb-20 bg-[#0C0B11] relative overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <button
                key={project.id}
                onClick={() => openStory(project.slug)}
                className="group relative rounded-2xl overflow-hidden cursor-pointer text-left h-[380px]"
              >
                <img
                  src={project.coverImage || project.image}
                  alt={`${project.title}: ${project.tagline}`}
                  title={`${project.title} ${project.category}`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(135deg, ${project.color}40 0%, transparent 60%)` }}
                />
                <span
                  className="absolute top-5 left-5 inline-flex items-center gap-1.5 px-3 py-1.5 text-white text-xs font-semibold rounded-full border"
                  style={{
                    background: `${project.color}50`,
                    backdropFilter: 'blur(8px)',
                    borderColor: `${project.color}80`,
                  }}
                >
                  {project.comingSoon && (
                    <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-white/90" />
                  )}
                  {project.comingSoon ? 'Coming Soon' : project.category}
                </span>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white/50 text-xs uppercase tracking-widest mb-1.5">{project.year}</p>
                  <h3 className="font-editorial font-black text-white text-2xl mb-2">{project.title}</h3>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-5 h-px" style={{ background: project.color }} />
                    <p className="text-white/60 text-sm line-clamp-1">{project.tagline}</p>
                  </div>
                  <span
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3"
                    style={{ color: project.color }}
                  >
                    {project.comingSoon ? 'Story in Progress' : 'Read Story'}{' '}
                    <i className={project.comingSoon ? 'ri-time-line' : 'ri-arrow-right-line'} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon */}
      {comingSoonProjects.length > 0 && (
        <section className="pb-20 bg-[#0C0B11] relative overflow-hidden">
          <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 lg:px-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] text-white/60 text-xs font-semibold uppercase tracking-[0.15em]">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse" />
                    Coming Soon
                  </span>
                </div>
                <h2 className="font-editorial font-black text-white text-2xl md:text-4xl leading-tight">
                  In the Works
                </h2>
              </div>
              <p className="text-white/40 text-sm md:text-base max-w-sm leading-relaxed">
                New brand stories we&apos;re building right now. Full case studies land as each one wraps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {comingSoonProjects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => openStory(project.slug)}
                  className="group relative rounded-2xl overflow-hidden cursor-pointer text-left h-[340px] border border-white/[0.06]"
                >
                  <img
                    src={project.coverImage || project.image}
                    alt={`${project.title}: ${project.tagline}`}
                    title={`${project.title} ${project.category}`}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
                  <span
                    className="absolute top-5 left-5 inline-flex items-center gap-1.5 px-3 py-1.5 text-white text-xs font-semibold rounded-full border"
                    style={{
                      background: `${project.color}50`,
                      backdropFilter: 'blur(8px)',
                      borderColor: `${project.color}80`,
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-white/90" />
                    Coming Soon
                  </span>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-white/50 text-xs uppercase tracking-widest mb-1.5">{project.category}</p>
                    <h3 className="font-editorial font-black text-white text-2xl mb-2">{project.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed mb-4 line-clamp-2">
                      {project.teaser || project.tagline}
                    </p>
                    <span
                      className="inline-flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3"
                      style={{ color: project.color }}
                    >
                      Story in Progress <i className="ri-time-line" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Instagram CTA */}
      <section className="pb-24 bg-[#0C0B11] relative overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-8 text-center">
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] px-6 md:px-12 py-12 md:py-16">
            <div className="w-16 h-16 flex items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] mx-auto mb-6">
              <i className="ri-instagram-line text-3xl text-[#a855f7]" />
            </div>
            <h2 className="font-editorial font-black text-white text-2xl md:text-3xl mb-4 leading-tight">
              Follow the work in real time
            </h2>
            <p className="text-white/40 text-sm md:text-base leading-relaxed mb-8">
              Fresh builds, live campaigns, and new brand stories land on our feed first.
            </p>
            <a
              href="https://instagram.com/brandstackagency"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="inline-flex items-center gap-3 px-7 py-3.5 text-white font-bold rounded-full hover:opacity-90 transition-all duration-300 hover:scale-105 whitespace-nowrap cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #6b21a8 0%, #7C3AED 60%, #a855f7 100%)',
                boxShadow: '0 4px 24px rgba(124,58,237,0.35)',
              }}
            >
              <i className="ri-instagram-line text-xl" />
              <span>@brandstackagency</span>
              <i className="ri-arrow-right-up-line text-lg" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}