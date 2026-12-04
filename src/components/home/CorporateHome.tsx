import React from 'react';
import { ArrowRight, Building2, Cpu, Megaphone, MapPin, Phone, Mail } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { getAssetUrl } from '../../utils/assets';

interface CorporateHomeProps {
  onNavigate: (view: string, detailSlug?: string) => void;
}

export const CorporateHome: React.FC<CorporateHomeProps> = ({ onNavigate }) => {
  const { settings, businesses, projects } = useData();
  const realProjects = projects.filter(p => p.publication_status === 'published').slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-white pt-[76px]">
        <div className="mx-auto grid min-h-[650px] max-w-[1280px] items-stretch px-5 sm:px-8 lg:grid-cols-[52%_48%]">
          <div className="flex flex-col justify-center py-16 lg:pr-14 lg:py-20">
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.22em] text-[#1D6845]">Tchuki Group · Malawi & International</p>
            <h1 className="max-w-[700px] text-[44px] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#18251E] sm:text-[58px] lg:text-[68px]">
              Growing Ideas. <span className="text-[#1D6845]">Building Businesses.</span> Creating Impact.
            </h1>
            <p className="mt-7 max-w-[590px] text-lg leading-8 text-[#69756D]">
              Tchuki Group is a diversified business group driving innovation through technology, agriculture and media. We create practical solutions that empower businesses, communities and organisations.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => onNavigate('businesses')} className="flex items-center gap-3 bg-[#103D2B] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#1D6845]">
                Explore Our Businesses <ArrowRight className="h-4 w-4" />
              </button>
              <button onClick={() => onNavigate('contact')} className="border border-[#C8D1CA] px-6 py-4 text-sm font-bold text-[#103D2B] transition hover:border-[#1D6845] hover:bg-[#F5F7F5]">
                Partner With Us
              </button>
            </div>
          </div>
          <div className="relative min-h-[420px] lg:min-h-full">
            <img src={getAssetUrl('/assets/hero_tchuki_agricultural_tech_1792796707277.webp')} alt="Tchuki Group agriculture and technology operations" width="1376" height="768" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute bottom-0 left-0 hidden border-l-4 border-[#C6A15B] bg-white px-7 py-5 shadow-xl sm:block">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#69756D]">One group. Shared purpose.</p>
              <p className="mt-1 text-xl font-bold text-[#103D2B]">Agriculture · Technology · Media</p>
            </div>
          </div>
        </div>
      </section>

      <section id="businesses-section" className="bg-[#F5F7F5] py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-5 border-b border-[#DCE3DD] pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1D6845]">Our businesses</p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#18251E] sm:text-5xl">Three capabilities. One vision.</h2>
            </div>
            <button onClick={() => onNavigate('businesses')} className="flex items-center gap-2 text-sm font-bold text-[#103D2B]">View all businesses <ArrowRight className="h-4 w-4" /></button>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {[
              { name: 'Tchuki Farms', image: '/assets/tchuki-farms-livestock.webp', text: 'Livestock, organic inputs, seedlings, irrigation and practical support for farmers and agricultural enterprises.', slug: 'tchuki-farms', Icon: Building2 },
              { name: 'Tchuki Digital', image: '/assets/tchuki_digital_studio_1792796708817.webp', text: 'Custom software, school and business systems, websites, mobile applications and digital automation.', slug: 'tchuki-digital', Icon: Cpu },
              { name: 'Tchuki Media House', image: '/assets/tchuki_digital_studio_1792796708817.webp', text: 'Digital marketing, video production, graphic design, advertising, social media and brand development.', slug: 'tchuki-digital', Icon: Megaphone },
            ].map(({ name, image, text, slug, Icon }) => (
              <article key={name} className="group border border-[#DCE3DD] bg-white">
                <div className="h-[250px] overflow-hidden bg-[#EEF2EE]"><img src={getAssetUrl(image)} alt={`${name} services`} width="640" height="500" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" /></div>
                <div className="p-7">
                  <Icon className="mb-5 h-7 w-7 text-[#C6A15B]" />
                  <h3 className="text-2xl font-bold text-[#18251E]">{name}</h3>
                  <p className="mt-3 min-h-[96px] leading-7 text-[#69756D]">{text}</p>
                  <button onClick={() => onNavigate('business-detail', slug)} className="mt-6 flex items-center gap-2 border-b border-[#1D6845] pb-1 text-sm font-bold text-[#103D2B]">Learn more <ArrowRight className="h-4 w-4" /></button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="overflow-hidden"><img src={getAssetUrl('/assets/aistudio/Tchuki_Corporate_Ecosystem_UI_Montage_628ed48e.webp')} alt="Tchuki Group corporate ecosystem" width="1200" height="900" loading="lazy" className="h-full max-h-[560px] w-full object-cover" /></div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1D6845]">About Tchuki Group</p>
              <h2 className="mt-4 text-4xl font-extrabold leading-tight text-[#18251E] sm:text-5xl">Rooted in real opportunities. Built for lasting progress.</h2>
              <p className="mt-6 text-lg leading-8 text-[#69756D]">Tchuki unites agricultural production, technology and creative capability to help organisations grow with confidence. Our work is practical, locally relevant and designed to create meaningful, sustainable impact.</p>
              <button onClick={() => onNavigate('about')} className="mt-8 flex items-center gap-3 bg-[#103D2B] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#1D6845]">Discover Tchuki Group <ArrowRight className="h-4 w-4" /></button>
            </div>
          </div>
        </div>
      </section>

      {realProjects.length > 0 && (
        <section id="projects-section" className="bg-[#103D2B] py-20 sm:py-28 text-white">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="mb-10 flex items-end justify-between border-b border-white/20 pb-7">
              <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B]">Selected work</p><h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">Projects delivering real capability</h2></div>
              <button onClick={() => onNavigate('projects')} className="hidden items-center gap-2 text-sm font-bold sm:flex">View projects <ArrowRight className="h-4 w-4" /></button>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {realProjects.map(project => (
                <article key={project.id} className="border border-white/15 bg-white text-[#18251E]">
                  <div className="h-52 overflow-hidden bg-[#EEF2EE]"><img src={project.cover_image_url} alt={project.title} width="640" height="416" loading="lazy" className="h-full w-full object-cover" /></div>
                  <div className="p-6"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1D6845]">{project.category}</p><h3 className="mt-3 text-xl font-bold">{project.title}</h3><p className="mt-3 line-clamp-3 text-sm leading-6 text-[#69756D]">{project.description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-[#F5F7F5] py-20">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1D6845]">Partnerships & opportunities</p><h2 className="mt-3 text-4xl font-extrabold text-[#18251E] sm:text-5xl">Build with Tchuki.</h2><p className="mt-5 max-w-2xl text-lg leading-8 text-[#69756D]">We welcome business partnerships, investors, institutions, organisations and development partners.</p></div>
          <button onClick={() => onNavigate('contact')} className="flex items-center justify-center gap-3 bg-[#C6A15B] px-7 py-4 text-sm font-bold text-[#103D2B] transition hover:bg-[#D2B370]">Start a Conversation <ArrowRight className="h-4 w-4" /></button>
        </div>
      </section>

      <section id="contact" className="border-t border-[#DCE3DD] bg-white py-20">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 sm:px-8 md:grid-cols-3">
          <a href={`tel:${settings.contact_phone}`} className="flex gap-4 border-b border-[#DCE3DD] pb-7"><Phone className="h-5 w-5 text-[#1D6845]" /><span><b className="block text-[#18251E]">Call us</b><span className="mt-1 block text-[#69756D]">{settings.contact_phone}</span></span></a>
          <a href={`mailto:${settings.contact_email}`} className="flex gap-4 border-b border-[#DCE3DD] pb-7"><Mail className="h-5 w-5 text-[#1D6845]" /><span><b className="block text-[#18251E]">Email us</b><span className="mt-1 block break-all text-[#69756D]">{settings.contact_email}</span></span></a>
          <button onClick={() => onNavigate('contact')} className="flex gap-4 text-left"><MapPin className="h-5 w-5 shrink-0 text-[#1D6845]" /><span><b className="block text-[#18251E]">Visit or enquire</b><span className="mt-1 block text-[#69756D]">Malawi · International services</span></span></button>
        </div>
      </section>
    </>
  );
};
