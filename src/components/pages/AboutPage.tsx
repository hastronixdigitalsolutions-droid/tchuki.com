import React from 'react';
import { ArrowRight, Globe2, Handshake, Leaf, ShieldCheck } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { getAssetUrl } from '../../utils/assets';

interface AboutPageProps {
  onNavigate: (view: string, detailSlug?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { settings } = useData();

  return (
    <div className="pt-[76px]">
      <section className="bg-[#F5F7F5]">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1D6845]">About Tchuki Group</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-[#18251E] sm:text-5xl">
              One vision. Practical progress for people and business.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#69756D]">
              Tchuki is a diversified business group founded in Malawi, bringing together agriculture, technology and creative capability to turn promising ideas into lasting impact.
            </p>
            <button
              onClick={() => onNavigate('businesses')}
              className="mt-8 inline-flex min-h-12 items-center gap-3 bg-[#103D2B] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1D6845]"
            >
              Meet our businesses <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="relative min-h-[320px] overflow-hidden sm:min-h-[440px]">
            <img
              src={getAssetUrl('/assets/tchuki_farms_field_1792796708179.webp')}
              alt="Cultivated fields representing Tchuki Group's work in agriculture"
              width="1200"
              height="800"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute bottom-0 left-0 max-w-sm border-l-4 border-[#C6A15B] bg-white p-5 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#69756D]">Our purpose</p>
              <p className="mt-2 text-xl font-bold leading-snug text-[#103D2B]">Growing ideas into outcomes that strengthen communities.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.8fr] lg:gap-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1D6845]">How we work</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-extrabold leading-tight text-[#18251E] sm:text-4xl">
              Rooted in real needs. Built to create durable value.
            </h2>
            <p className="mt-6 text-base leading-8 text-[#69756D]">
              We bring foundational industries and modern digital tools together. Tchuki Farms supports farmers with agricultural inputs, livestock, seedlings and practical advisory. Tchuki Digital and Tchuki Media House help organisations communicate clearly, modernise operations and reach more customers.
            </p>
            <p className="mt-5 text-base leading-8 text-[#69756D]">
              Each venture is grounded in local knowledge and a commitment to reliable delivery. From Malawi, we work with businesses, institutions and partners across the region and beyond.
            </p>
          </div>
          <div className="border-t border-[#DCE3DD]">
            {[
              { icon: Leaf, title: 'Practical innovation', copy: 'Useful products and services shaped around real challenges.' },
              { icon: ShieldCheck, title: 'Reliable execution', copy: 'Thoughtful delivery, clear communication and quality at every step.' },
              { icon: Handshake, title: 'Shared progress', copy: 'Long-term relationships that create opportunity for communities and partners.' },
            ].map(({ icon: Icon, title, copy }, index) => (
              <div key={title} className="grid grid-cols-[48px_1fr] gap-4 border-b border-[#DCE3DD] py-6">
                <span className="text-sm font-bold text-[#C6A15B]">0{index + 1}</span>
                <div>
                  <Icon className="h-5 w-5 text-[#1D6845]" aria-hidden="true" />
                  <h3 className="mt-3 text-lg font-bold text-[#18251E]">{title}</h3>
                  <p className="mt-1 leading-7 text-[#69756D]">{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#103D2B] py-12 text-white sm:py-16">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A15B]">Malawi · Regional · Global</p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">A group built to move good ideas forward.</h2>
          </div>
          <div className="flex items-center gap-3 text-sm text-white/75">
            <Globe2 className="h-5 w-5 text-[#C6A15B]" />
            <span>{settings.primary_market}</span>
          </div>
        </div>
      </section>
    </div>
  );
};
