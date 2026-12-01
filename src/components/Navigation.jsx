import React, { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'About us', href: '#aboutus' },
  { name: 'Amenities', href: '#specifications' },
  { name: 'Floor plans', href: '#floor-plans' },
  { name: 'Price', href: '#price' },
  { name: 'Location', href: '#location' },
];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const phoneNumber = '917408816734';
  const whatsappMessage = 'Hi, I Need the Brochure';
  const lightSurface = isScrolled || isMobileMenuOpen;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > window.innerHeight - 100);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${lightSurface ? 'bg-[#fbfff8]/95 shadow-[0_8px_28px_rgba(38,58,50,0.08)] backdrop-blur-xl' : 'bg-transparent'}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#aboutus" className={`leading-none transition-colors ${lightSurface ? 'text-[#263a32]' : 'text-white'}`}>
          <span className="block text-lg font-bold tracking-[0.12em]">ELDECO</span>
          <span className="mt-1 block font-playfair text-sm">Echoes of Eden</span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => <a key={link.name} href={link.href} className={`text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${lightSurface ? 'text-[#506159] hover:text-[#387154]' : 'text-white/85 hover:text-[#ccffcc]'}`}>{link.name}</a>)}
          <a href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full bg-[#ccffcc] px-5 text-xs font-bold uppercase tracking-[0.12em] text-[#263a32] transition hover:bg-white"><Download size={14} /> Brochure</a>
        </div>

        <button type="button" aria-label={isMobileMenuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={isMobileMenuOpen} onClick={() => setIsMobileMenuOpen((open) => !open)} className={`flex h-11 w-11 items-center justify-center rounded-full transition lg:hidden ${lightSurface ? 'bg-[#ccffcc] text-[#263a32]' : 'border border-white/50 bg-black/10 text-white'}`}>
          {isMobileMenuOpen ? <X size={21} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`overflow-hidden transition-all duration-300 lg:hidden ${isMobileMenuOpen ? 'max-h-96 border-t border-[#79b990]/25 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-[#fbfff8] px-6 py-6">
          <div className="grid grid-cols-2 gap-x-4 gap-y-5">{navLinks.map((link) => <a key={link.name} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-semibold text-[#506159] transition hover:text-[#387154]">{link.name}</a>)}</div>
          <a href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`} target="_blank" rel="noopener noreferrer" className="mt-7 flex h-12 items-center justify-center gap-2 rounded-full bg-[#ccffcc] text-xs font-bold uppercase tracking-[0.14em] text-[#263a32]"><Download size={15} /> Download brochure</a>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
