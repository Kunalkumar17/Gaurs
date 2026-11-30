import React from 'react';
import { Building2, Droplets, Leaf, Sparkles } from 'lucide-react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const highlights = [
  { icon: Building2, title: 'Thoughtful scale', text: '5 acres with only 3 towers, leaving room to breathe.' },
  { icon: Sparkles, title: 'Made to last', text: 'MIVAN construction and a high-quality factory finish.' },
  { icon: Droplets, title: 'A graceful arrival', text: 'A signature water feature welcomes you home.' },
  { icon: Leaf, title: 'Naturally responsible', text: 'An IGBC Gold targeted sustainable development.' },
];

const VisionSection = () => {
  const [ref, isVisible] = useScrollAnimation();
  const reveal = isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0';

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#fbfff8] py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-[#ccffcc]/70 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.025] bg-[url('/pattern.png')] bg-cover" />

      <div className="container relative z-10 mx-auto px-6">
        <div className={`mx-auto max-w-3xl text-center transition-all duration-700 ${reveal}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#387154]">Design with intention</p>
          <h2 className="mt-5 font-playfair text-4xl font-semibold leading-tight text-[#263a32] sm:text-5xl md:text-6xl">Planning that works<br className="hidden sm:block" /> quietly, every day.</h2>
          <p className="mx-auto mt-6 max-w-2xl font-montserrat text-base leading-8 text-[#506159]">Every detail at Echoes of Eden is considered to make arriving, living, and connecting feel effortless.</p>
        </div>

        <div className={`mt-14 grid items-stretch gap-6 lg:grid-cols-[0.95fr_1.05fr] transition-all delay-150 duration-700 ${reveal}`}>
          <div className="relative min-h-[420px] overflow-hidden rounded-2xl shadow-[0_20px_45px_rgba(38,58,50,0.12)] lg:min-h-full">
            <img src="/eldeco/gallery/courtyard.jpg" alt="Landscaped courtyard at Eldeco Echoes of Eden" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#263a32]/65 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ccffcc]">Designed for ease</p>
              <p className="mt-3 max-w-md font-playfair text-2xl leading-tight sm:text-3xl">A considered setting for a life that feels beautifully uncomplicated.</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map(({ icon, title, text }, index) => (
              <article key={title} className={`rounded-2xl border border-[#79b990]/30 bg-[#efffec]/75 p-6 transition-all duration-500 hover:-translate-y-1 hover:bg-[#ccffcc]/60 hover:shadow-lg sm:p-7 ${isVisible ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: `${250 + index * 90}ms` }}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ccffcc] text-[#387154]">{React.createElement(icon, { size: 21, strokeWidth: 1.5 })}</span>
                <h3 className="mt-7 font-playfair text-2xl font-semibold text-[#263a32]">{title}</h3>
                <p className="mt-3 font-montserrat text-sm leading-7 text-[#506159]">{text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className={`mt-8 flex flex-col justify-between gap-5 rounded-2xl border border-[#79b990]/30 bg-white/70 px-6 py-5 font-montserrat text-sm text-[#506159] transition-all delay-500 duration-700 sm:flex-row sm:items-center sm:px-8 ${reveal}`}>
          <p>5-metre-high entrance lobby · modern drop-off canopy · 24-metre-wide approach road</p>
          <p className="shrink-0 font-semibold uppercase tracking-[0.14em] text-[#387154]">5 lifts per tower</p>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
