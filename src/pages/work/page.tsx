import { useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Footer from '@/pages/home/components/Footer';
import ScrollReveal from '@/components/feature/ScrollReveal';
import StoryNav from './components/StoryNav';
import StoryHero from './components/StoryHero';
import StoryArticle from './components/StoryArticle';
import StoryComingSoon from './components/StoryComingSoon';
import { getAllProjects, getBrandLogo, isLightColor, getBrandGradient } from '@/data/projects';
import { getBrandStory } from '@/data/stories';

export default function WorkStoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const projects = useMemo(() => getAllProjects(), []);
  const project = projects.find((p) => p.slug === slug);
  const moreProjects = projects.filter((p) => p.slug !== slug && !p.comingSoon).slice(0, 3);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0C0B11] flex flex-col items-center justify-center text-center px-6">
        <div className="w-16 h-16 flex items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] mb-6">
          <i className="ri-file-search-line text-3xl text-white/40"></i>
        </div>
        <h1 className="font-editorial font-black text-white text-3xl mb-3">Story not found</h1>
        <p className="text-white/40 text-sm max-w-sm mb-8">
          We couldn&apos;t find that brand story. It may have been moved or renamed.
        </p>
        <button
          onClick={() => navigate('/projects')}
          className="px-6 py-3 bg-white text-[#0C0B11] font-semibold rounded-full hover:bg-white/90 transition-all cursor-pointer whitespace-nowrap"
        >
          Back to Projects
        </button>
      </div>
    );
  }

  const story = getBrandStory(project.slug, project);
  const logo = getBrandLogo(project.slug) || project.logo || '';
  const lightBrand = isLightColor(project.color);
  const ctaText = lightBrand ? '#0C0B11' : '#ffffff';
  const ctaBtnText = lightBrand ? '#0C0B11' : project.color;

  return (
    <div className="min-h-screen bg-[#0C0B11]">
      <StoryNav color={project.color} gradient={getBrandGradient(project)} onBack={() => navigate('/projects')} />

      {project.comingSoon ? (
        <StoryComingSoon project={project} />
      ) : (
        <>
          <StoryHero project={project} story={story} logo={logo} />
          <StoryArticle project={project} story={story} />
        </>
      )}

      {/* More stories */}
      {moreProjects.length > 0 && (
        <section className="border-t border-white/[0.06]">
          <div className="max-w-5xl mx-auto px-6 md:px-10 py-16 md:py-20">
            <div className="flex items-center justify-between mb-10">
              <h2 className="font-editorial font-black text-white text-2xl md:text-3xl">
                More Stories
              </h2>
              <button
                onClick={() => navigate('/projects')}
                className="flex items-center gap-2 text-sm font-semibold text-white/50 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                View All Work <i className="ri-arrow-right-line"></i>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {moreProjects.map((p, i) => (
                <ScrollReveal key={p.slug} delay={i * 110} className="h-full">
                  <button
                    onClick={() => navigate(`/work/${p.slug}`)}
                    className="group relative w-full rounded-2xl overflow-hidden h-64 text-left cursor-pointer"
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(8,8,12,0.92) 0%, rgba(8,8,12,0.1) 62%)',
                      }}
                    />
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background: `linear-gradient(135deg, ${p.color}40, transparent 60%)` }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="text-white/50 text-[11px] uppercase tracking-widest mb-1">
                        {p.category}
                      </p>
                      <h3 className="font-editorial font-black text-white text-lg">{p.title}</h3>
                    </div>
                  </button>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section
        className="relative overflow-hidden"
        style={{ background: getBrandGradient(project) }}
      >
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '52px 52px',
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-10 py-20 text-center">
          <ScrollReveal>
            <h2
              className="font-editorial font-black text-3xl md:text-5xl mb-4 leading-tight"
              style={{ color: ctaText }}
            >
              Ready to build your brand story?
            </h2>
            <p
              className="text-base md:text-lg mb-8 leading-relaxed"
              style={{ color: ctaText, opacity: 0.85 }}
            >
              Let&apos;s create something worth writing about. Tell us about your project.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white font-bold rounded-full hover:bg-white/90 transition-all duration-300 cursor-pointer whitespace-nowrap"
              style={{ color: ctaBtnText }}
            >
              Book Us For This
              <i className="ri-arrow-right-line text-lg"></i>
            </button>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}