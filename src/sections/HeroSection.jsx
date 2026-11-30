import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';

const heroImages = [
  { src: '/eldeco/gallery/hero.jpg', alt: 'Artistic impression of Eldeco Echoes of Eden residences' },
  { src: '/eldeco/gallery/courtyard.jpg', alt: 'Artistic impression of landscaped residences at Eldeco Echoes of Eden' },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const phoneNumber = '918745805409';
  const whatsappMessage = 'Hi, I Need the Brochure';

  useEffect(() => {
    const interval = setInterval(() => setCurrentSlide((slide) => (slide + 1) % heroImages.length), 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[680px] overflow-hidden bg-[#292522] text-white sm:min-h-[760px] lg:min-h-screen">
      {heroImages.map((image, index) => (
        <div key={image.src} className={`absolute inset-0 transition-opacity duration-[1600ms] ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
          <img src={image.src} alt={image.alt} className={`h-full w-full object-cover object-center transition-transform duration-[7000ms] ${index === currentSlide ? 'scale-105' : 'scale-100'}`} />
        </div>
      ))}

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,23,20,0.76)_0%,rgba(18,23,20,0.42)_47%,rgba(18,23,20,0.12)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/55 to-transparent" />
      <div className="pointer-events-none absolute left-[10%] top-1/4 h-48 w-48 rounded-full border border-[#ccffcc]/30" />

      <div className="relative z-10 mx-auto flex min-h-[680px] max-w-7xl items-center px-6 pb-16 pt-32 sm:min-h-[760px] sm:px-12 lg:min-h-screen lg:px-16">
        <div className="max-w-3xl">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#ccffcc]"><span className="h-px w-10 bg-[#ccffcc]" /> Sector 22D · Yamuna Expressway</p>
          <h1 className="font-playfair text-5xl font-semibold leading-[0.98] tracking-[-0.03em] sm:text-6xl md:text-7xl lg:text-8xl">A slower life,<br /><em className="font-normal text-[#ccffcc]">beautifully lived.</em></h1>
          <p className="mt-7 max-w-xl font-montserrat text-base font-light leading-8 text-white/85 sm:text-lg">Introducing thoughtfully crafted 3 BR VRV air-conditioned homes, surrounded by calm, green possibility.</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#ccffcc] px-7 text-xs font-bold uppercase tracking-[0.15em] text-[#263a32] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_14px_30px_rgba(204,255,204,0.24)]"><Download size={16} /> Download brochure</a>
            <a href="#aboutus" className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/45 px-7 text-xs font-bold uppercase tracking-[0.15em] text-white transition duration-300 hover:border-[#ccffcc] hover:bg-white/10"><span>Discover Eldeco</span><ArrowUpRight size={16} /></a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-7 left-6 right-6 z-10 flex items-end justify-between sm:bottom-10 sm:left-12 sm:right-12 lg:left-16 lg:right-16">
        <a href="#contact-form" className="hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-[#ccffcc] sm:inline-flex"><ArrowDown size={16} /> Enquire now</a>
        <div className="ml-auto flex gap-2" aria-label="Hero image navigation">
          {heroImages.map((image, index) => <button key={image.src} type="button" aria-label={`Show image ${index + 1}`} onClick={() => setCurrentSlide(index)} className={`h-1.5 rounded-full transition-all duration-300 ${index === currentSlide ? 'w-10 bg-[#ccffcc]' : 'w-4 bg-white/50 hover:bg-white'}`} />)}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
