import React from 'react';
import { ArrowUpRight, Phone, Mail, MapPin } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { getAssetUrl } from '../../utils/assets';

interface FooterProps {
  onNavigate: (view: string, detailSlug?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { settings, businesses } = useData();

  return (
    <footer className="bg-[#103D2B] text-white">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8">
        <div className="grid gap-10 border-b border-white/15 pb-12 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.3fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={getAssetUrl('/assets/aistudio/Tchuki_Group_Eco-Tech_Logo_b371a75d.webp')}
                alt="Tchuki Group"
                width="48"
                height="48"
                className="h-12 w-auto"
              />
              <div>
                <strong className="block text-xl">TCHUKI</strong>
                <small className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#C6A15B]">
                  Group
                </small>
              </div>
            </div>
            <p className="mt-5 max-w-md leading-7 text-white/70">{settings.footer_text}</p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75">
              {Object.entries(settings.social_links)
                .filter(([, url]) => Boolean(url))
                .map(([network, url]) => (
                  <a
                    key={network}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="capitalize transition-colors hover:text-[#C6A15B]"
                  >
                    {network}
                  </a>
                ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-[#C6A15B]">Businesses</h3>
            <ul className="mt-5 space-y-3">
              {businesses.map((business) => (
                <li key={business.id}>
                  <button
                    onClick={() => onNavigate('business-detail', business.slug)}
                    className="flex items-center gap-2 text-left text-sm text-white/80 hover:text-white"
                  >
                    {business.name}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-[#C6A15B]">Company</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              <li><button onClick={() => onNavigate('about')}>About Us</button></li>
              <li><button onClick={() => onNavigate('projects')}>Our Projects</button></li>
              <li><button onClick={() => onNavigate('insights')}>Partnerships</button></li>
              <li><button onClick={() => onNavigate('contact')}>Contact Us</button></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-[#C6A15B]">Contact</h3>
            <div className="mt-5 space-y-4 text-sm text-white/80">
              <a href={`tel:${settings.contact_phone}`} className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#C6A15B]" />
                {settings.contact_phone}
              </a>
              <a href={`mailto:${settings.contact_email}`} className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" />
                <span className="break-all">{settings.contact_email}</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" />
                Malawi · International services
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-7 text-xs text-white/55 sm:flex-row">
          <span>© {new Date().getFullYear()} Tchuki Group. All rights reserved.</span>
          <span>www.tchuki.online</span>
        </div>
      </div>
    </footer>
  );
};
