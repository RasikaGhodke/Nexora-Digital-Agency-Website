import { useEffect, useState } from 'react';
import { ExternalLink, Maximize2, X } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type ProjectItem,
  getWhatsAppUrl,
} from '../data/agencyData';
import { WhatsAppIcon } from './SocialIcons';

interface ProjectCardProps {
  project: ProjectItem;
  onPreviewImage: (project: ProjectItem) => void;
}

// Reusable data-driven project card supporting easy future portfolio additions
export function ProjectCard({ project, onPreviewImage }: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-white/12 bg-[#121212] transition-colors duration-200 hover:border-[#D6AD55]/55">
      {/* Original Uploaded Project Creative — Preserved Aspect Ratio, Zero Cropping */}
      <button
        type="button"
        onClick={() => onPreviewImage(project)}
        className="relative aspect-square w-full cursor-pointer overflow-hidden bg-[#0A0A0A] text-left focus-visible:outline-[#D6AD55]"
        aria-label={`View full project creative for ${project.name}`}
      >
        {!imageFailed ? (
          <img
            src={project.thumbnail}
            alt={`${project.name} — ${project.category} showcase creative`}
            className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#171717] p-6 text-center">
            <p className="font-serif text-xl font-semibold text-[#D6AD55]">{project.name}</p>
            <p className="mt-2 text-xs text-white/60">{project.category}</p>
          </div>
        )}

        <div className="pointer-events-none absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#D6AD55]/40 bg-[#080808]/85 text-[#D6AD55] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <Maximize2 className="h-4 w-4" />
        </div>
      </button>

      {/* Project Content */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-medium tracking-[0.14em] text-[#D6AD55] uppercase">
            <span>Project {project.index}</span>
            {project.completionDate && (
              <span className="text-white/50">{project.completionDate}</span>
            )}
          </div>

          <h3 className="mt-2.5 font-serif text-xl font-semibold leading-snug text-white">
            {project.name}
          </h3>

          <p className="mt-1 text-xs font-medium text-white/55">{project.category}</p>

          <p className="mt-4 text-sm leading-[1.75] text-white/74">{project.description}</p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#D6AD55] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#080808] transition-colors duration-200 hover:bg-[#E4C57A]"
          >
            <span>View Live Project</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <a
            href={getWhatsAppUrl(
              `Hello NEXORA Digital Agency! I saw your project "${project.name}" and would like a similar website for my business.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#D6AD55]/40 px-3.5 text-[#D6AD55] transition-colors hover:border-[#D6AD55] hover:bg-[#D6AD55]/10"
            aria-label={`Enquire on WhatsApp about a website like ${project.name}`}
            title="Enquire on WhatsApp"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function PortfolioSection() {
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="portfolio"
      className="relative bg-[#080808] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#D6AD55] uppercase">
              Selected Completed Projects
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight text-white">
              Our Work Speaks{' '}
              <span className="italic text-[#D6AD55]">for Itself.</span>
            </h2>
            <p className="mt-3 text-sm text-white/68 sm:text-base">
              From Creative Ideas to Powerful Digital Experiences.
            </p>
          </div>

          <a
            href={getWhatsAppUrl(
              'Hello NEXORA Digital Agency! I explored your portfolio and would like to build a website for my business.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-fit items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-[#D6AD55]/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#D6AD55] transition-colors duration-200 hover:bg-[#D6AD55] hover:text-[#080808]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Start Your Project</span>
          </a>
        </div>

        {/* 3 Completed Projects Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onPreviewImage={setLightboxProject}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {lightboxProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setLightboxProject(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-sm border border-[#D6AD55]/35 bg-[#0E0E0E] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <h3 id="lightbox-title" className="font-serif text-lg font-semibold text-white">
                  {lightboxProject.name}
                </h3>
                <p className="text-xs text-[#D6AD55]">{lightboxProject.category}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close project preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-[#080808] p-3 sm:p-5">
              <img
                src={lightboxProject.thumbnail}
                alt={`${lightboxProject.name} full project preview`}
                className="mx-auto max-h-[65vh] w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4">
              <p className="max-w-md text-xs text-white/65">{lightboxProject.description}</p>
              <a
                href={lightboxProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#D6AD55] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#080808] transition-colors hover:bg-[#E4C57A]"
              >
                <span>View Live Project</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
