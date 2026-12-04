import React, { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Project } from '../../types';
import { BeforeAfterSlider } from '../common/BeforeAfterSlider';
import { getAssetUrl } from '../../utils/assets';

interface ProjectsPageProps {
  onNavigate: (view: string, detailSlug?: string) => void;
}

type ProjectFilter = 'all' | 'farms' | 'digital';

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const { projects, businesses } = useData();
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const publishedProjects = projects.filter((project) => project.publication_status === 'published');
  const filteredProjects = publishedProjects.filter((project) => {
    if (activeFilter === 'farms') return project.business_id.includes('farm');
    if (activeFilter === 'digital') return project.business_id.includes('digital');
    return true;
  });

  return (
    <div className="pt-[76px]">
      <section className="bg-[#F5F7F5]">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1D6845]">Selected work</p>
          <div className="mt-4 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-[#18251E] sm:text-5xl">
                Projects shaped around real-world needs.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#69756D]">
                A selection of published work from across Tchuki’s agriculture and digital ventures.
              </p>
            </div>
            <div className="flex flex-wrap gap-2" aria-label="Filter projects">
              {([
                ['all', 'All work'],
                ['farms', 'Tchuki Farms'],
                ['digital', 'Tchuki Digital'],
              ] as const).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={activeFilter === value}
                  onClick={() => setActiveFilter(value)}
                  className={`min-h-10 border px-4 text-sm font-semibold transition-colors ${
                    activeFilter === value
                      ? 'border-[#103D2B] bg-[#103D2B] text-white'
                      : 'border-[#C8D1CA] bg-white text-[#536258] hover:border-[#1D6845] hover:text-[#103D2B]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-[1280px] gap-x-8 gap-y-12 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const business = businesses.find((item) => item.id === project.business_id);
            return (
              <button
                type="button"
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group text-left"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F5F7F5]">
                  {project.cover_image_url && (
                    <img
                      src={project.cover_image_url}
                      alt={project.title}
                      width="800"
                      height="600"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                  <span className="absolute bottom-4 left-4 bg-white px-3 py-2 text-xs font-bold text-[#103D2B]">
                    {business?.name || 'Tchuki Group'}
                  </span>
                  <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-[#103D2B] text-white transition-colors group-hover:bg-[#1D6845]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="border-b border-[#DCE3DD] py-5">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#1D6845]">{project.category}</p>
                  <h2 className="mt-2 text-xl font-bold text-[#18251E] group-hover:text-[#1D6845]">{project.title}</h2>
                  <p className="mt-3 line-clamp-3 leading-7 text-[#69756D]">{project.description}</p>
                  {project.metrics?.[0] && (
                    <p className="mt-4 text-sm font-semibold text-[#103D2B]">
                      <span className="text-[#C6A15B]">{project.metrics[0].value}</span> {project.metrics[0].label}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
          {filteredProjects.length === 0 && (
            <p className="py-12 text-[#69756D] md:col-span-2 lg:col-span-3">There are no published projects in this category yet.</p>
          )}
        </div>
      </section>

      {selectedProject && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-[#103D2B]/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="relative my-8 max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-white p-6 text-[#18251E] sm:p-9" onClick={(event) => event.stopPropagation()}>
            <button type="button" onClick={() => setSelectedProject(null)} className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center bg-[#F5F7F5] text-[#103D2B]" aria-label="Close project details">
              <X className="h-5 w-5" />
            </button>
            <p className="pr-12 text-xs font-bold uppercase tracking-[0.16em] text-[#1D6845]">
              {businesses.find((item) => item.id === selectedProject.business_id)?.name} · {selectedProject.category}
            </p>
            <h2 id="project-title" className="mt-3 pr-12 text-2xl font-extrabold sm:text-3xl">{selectedProject.title}</h2>
            <p className="mt-4 leading-7 text-[#69756D]">{selectedProject.description}</p>

            {selectedProject.before_image_url && selectedProject.after_image_url && (
              <div className="mt-7">
                <BeforeAfterSlider
                  beforeImage={selectedProject.before_image_url}
                  afterImage={selectedProject.after_image_url}
                  beforeLabel="Before"
                  afterLabel="After"
                />
              </div>
            )}

            {selectedProject.metrics && selectedProject.metrics.length > 0 && (
              <div className="mt-7 grid gap-5 border-y border-[#DCE3DD] py-5 sm:grid-cols-3">
                {selectedProject.metrics.map((metric, index) => (
                  <div key={`${metric.label}-${index}`}>
                    <p className="text-2xl font-bold text-[#1D6845]">{metric.value}</p>
                    <p className="mt-1 text-sm text-[#69756D]">{metric.label}</p>
                  </div>
                ))}
              </div>
            )}

            {selectedProject.gallery_urls?.length ? (
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {selectedProject.gallery_urls.map((image, index) => (
                  <img key={`${image}-${index}`} src={image} alt={`${selectedProject.title} gallery image ${index + 1}`} width="480" height="320" loading="lazy" className="aspect-[3/2] w-full object-cover" />
                ))}
              </div>
            ) : null}

            <button
              type="button"
              onClick={() => {
                setSelectedProject(null);
                onNavigate('contact');
              }}
              className="mt-8 inline-flex min-h-11 items-center gap-2 bg-[#103D2B] px-5 py-3 text-sm font-bold text-white hover:bg-[#1D6845]"
            >
              Discuss a project <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
