import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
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
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const links = [
    ['Home', 'home'], ['About Us', 'about'], ['Our Businesses', 'businesses'],
    ['Our Projects', 'projects'], ['Partnerships', 'insights'], ['Contact Us', 'contact'],
  ] as const;

  const navigate = (view: string) => { onNavigate(view); setOpen(false); };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow ${scrolled ? 'border-b border-[#DEE5DF] shadow-[0_4px_24px_rgba(16,61,43,.08)]' : 'border-b border-transparent'}`}>
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 sm:px-8">
        <button onClick={() => navigate('home')} className="flex items-center gap-3 text-left" aria-label="Tchuki Group home">
          <img src={getAssetUrl('/assets/aistudio/Tchuki_Group_Eco-Tech_Logo_b371a75d.webp')} alt="Tchuki Group" width="44" height="44" className="h-11 w-auto object-contain" />
          <span><strong className="block text-lg font-extrabold leading-none text-[#103D2B]">TCHUKI</strong><small className="mt-1 block text-[9px] font-bold uppercase tracking-[0.24em] text-[#1D6845]">Group</small></span>
        </button>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {links.map(([label, view]) => (
            <button key={view} onClick={() => navigate(view)} className={`relative py-3 text-sm font-semibold ${currentView === view ? 'text-[#1D6845]' : 'text-[#69756D] hover:text-[#103D2B]'}`}>
              {label}{currentView === view && <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#C6A15B]" />}
            </button>
          ))}
        </nav>
        <button onClick={() => navigate('contact')} className="hidden items-center gap-2 bg-[#103D2B] px-5 py-3 text-sm font-bold text-white hover:bg-[#1D6845] sm:flex">Get in Touch <ArrowUpRight className="h-4 w-4" /></button>
        <button onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center border border-[#DCE3DD] text-[#103D2B] lg:hidden" aria-expanded={open} aria-label="Toggle navigation">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
      </div>
      {open && <div className="border-t border-[#E5EBE6] bg-white px-5 py-5 shadow-lg lg:hidden"><nav className="mx-auto flex max-w-[1280px] flex-col">{links.map(([label, view]) => <button key={view} onClick={() => navigate(view)} className="border-b border-[#EEF2EF] py-3 text-left text-base font-semibold text-[#18251E]">{label}</button>)}<button onClick={() => navigate('contact')} className="mt-5 bg-[#103D2B] px-5 py-3 text-sm font-bold text-white">Get in Touch</button></nav></div>}
    </header>
  );
};

