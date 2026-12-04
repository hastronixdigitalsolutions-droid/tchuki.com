import React from 'react';
import { ArrowUpRight, Sprout, Cpu, Megaphone } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { getAssetUrl } from '../../utils/assets';

interface BusinessesPageProps {
  onNavigate: (view: string, detailSlug?: string) => void;
}

export const BusinessesPage: React.FC<BusinessesPageProps> = ({ onNavigate }) => {
  const { businesses } = useData();
  const ventures = [...businesses].sort((a, b) => a.display_order - b.display_order);

  return (
    <div className="pt-[76px]">
      <section className="bg-[#F5F7F5]">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1D6845]">Our businesses</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_0.65fr] lg:items-end">
            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-[#18251E] sm:text-5xl">
              Complementary capabilities. A shared commitment to progress.
            </h1>
            <p className="max-w-xl leading-7 text-[#69756D]">
              Our ventures work across agriculture, technology and media to help people and organisations make meaningful progress.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          {ventures.map((business, index) => {
            const isFarms = business.slug.includes('farm');
            const Icon = isFarms ? Sprout : Cpu;
            return (
              <article
                key={business.id}
                className={`grid border-b border-[#DCE3DD] py-10 sm:py-14 lg:grid-cols-2 lg:items-center lg:gap-16 ${index % 2 ? 'lg:[&>div:first-child]:order-2' : ''}`}
              >
                <div className="relative min-h-[280px] overflow-hidden sm:min-h-[380px]">
                  <img
                    src={getAssetUrl(business.cover_image_url)}
                    alt={`${business.name} operations`}
                    width="1200"
                    height="800"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span className="absolute left-5 top-5 bg-white px-3 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#103D2B]">
                    {business.category}
                  </span>
                </div>
                <div className="pt-7 lg:py-8">
                  <div className="flex items-center gap-3 text-[#1D6845]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-[0.18em]">Venture 0{index + 1}</span>
                  </div>
                  <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#18251E] sm:text-4xl">{business.name}</h2>
                  <p className="mt-3 text-base font-semibold text-[#1D6845]">{business.slogan}</p>
                  <p className="mt-5 leading-8 text-[#69756D]">{business.full_description}</p>
                  {isFarms ? (
                    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#DCE3DD] pt-5 text-sm text-[#536258]">
                      {business.features.slice(0, 3).map((feature) => <li key={feature}>{feature}</li>)}
                    </ul>
                  ) : (
                    <div className="mt-6 border-t border-[#DCE3DD] pt-5">
                      <p className="flex items-center gap-2 text-sm font-bold text-[#18251E]">
                        <Megaphone className="h-4 w-4 text-[#C6A15B]" /> Tchuki Media House
                      </p>
                      <p className="mt-2 leading-7 text-[#69756D]">
                        Creative production, brand identity and digital marketing, delivered alongside Tchuki Digital’s technology services.
                      </p>
                    </div>
                  )}
                  <button
                    onClick={() => onNavigate('business-detail', business.slug)}
                    className="mt-7 inline-flex min-h-11 items-center gap-2 border-b border-[#1D6845] pb-1 text-sm font-bold text-[#103D2B] hover:text-[#1D6845]"
                  >
                    Explore {business.name} <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
