import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X, Phone } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { getAssetUrl } from '../../utils/assets';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, detailSlug?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { settings } = useData();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    ['Home', 'home'], ['About Us', 'about'], ['Our Businesses', 'businesses'],
    ['Our Projects', 'projects'], ['Partnerships', 'insights'], ['Contact Us', 'contact'],
  ] as const;

  const navigate = (view: string) => {
    onNavigate(view);
    setOpen(false);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 border-b border-[#DDE5DF] shadow-[0_6px_24px_rgba(18,59,42,.07)]' : 'bg-white/90 border-b border-white/30'}`}>
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 sm:px-8">
        <button onClick={() => navigate('home')} className="flex shrink-0 items-center gap-3 text-left" aria-label="Tchuki Group home">
          <img src={getAssetUrl('/assets/aistudio/Tchuki_Group_Eco-Tech_Logo_b371a75d.png')} alt="Tchuki Group" className="h-11 w-auto object-contain" />
          <span>
            <span className="block font-heading text-lg font-extrabold leading-none tracking-tight text-[#123B2A]">TCHUKI</span>
            <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.24em] text-[#1F6B45]">Group</span>
          </span>
        </button>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {links.map(([label, view]) => (
            <button key={view} onClick={() => navigate(view)} className={`relative py-3 text-sm font-semibold transition-colors ${currentView === view ? 'text-[#1F6B45]' : 'text-[#66736B] hover:text-[#123B2A]'}`}>
              {label}
              {currentView === view && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C9A34A]" />}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          <a href={`tel:${settings.contact_phone}`} className="hidden items-center gap-2 text-sm font-semibold text-[#66736B] xl:flex"><Phone className="h-4 w-4 text-[#1F6B45]" />{settings.contact_phone}</a>
          <button onClick={() => navigate('contact')} className="flex items-center gap-2 rounded-md bg-[#123B2A] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1F6B45]">
            Get in Touch <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <button onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center rounded-md border border-[#DDE5DF] text-[#123B2A] lg:hidden" aria-label="Toggle navigation" aria-expanded={open}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E4EBE6] bg-white px-5 py-5 shadow-xl lg:hidden">
          <nav className="mx-auto flex max-w-[1280px] flex-col" aria-label="Mobile navigation">
            {links.map(([label, view]) => (
              <button key={view} onClick={() => navigate(view)} className={`border-b border-[#EEF2EF] py-3 text-left text-base font-semibold ${currentView === view ? 'text-[#1F6B45]' : 'text-[#17231D]'}`}>{label}</button>
            ))}
            <button onClick={() => navigate('contact')} className="mt-5 flex items-center justify-center gap-2 rounded-md bg-[#123B2A] px-5 py-3 text-sm font-bold text-white">Get in Touch <ArrowUpRight className="h-4 w-4" /></button>
          </nav>
        </div>
      )}
    </header>
  );
};

