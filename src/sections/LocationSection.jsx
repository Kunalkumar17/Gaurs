import React from 'react';
import { Clapperboard, GraduationCap, MapPinned, Plane, Route, Trophy } from 'lucide-react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const locations = [
  { icon: Route, title: 'Yamuna Expressway', distance: '165 km', detail: 'A seamless NCR-to-Agra connection' },
  { icon: Plane, title: 'Noida International Airport', distance: '19 km', detail: 'As shown on the project location map' },
  { icon: Trophy, title: 'Jaypee Sports City', distance: '0.5 km', detail: 'As shown on the project location map' },
  { icon: GraduationCap, title: 'Galgotias University', distance: '5.9 km', detail: 'As shown on the project location map' },
  { icon: Clapperboard, title: 'Film City, Sector 21', distance: '9 km', detail: 'As shown on the project location map' },
  { icon: MapPinned, title: 'Buddha International Circuit', distance: '3 km', detail: 'As shown on the project location map' },
];

const LocationSection = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section ref={ref} id="location" className="relative overflow-hidden bg-[#fbfff8] py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-28 top-16 h-80 w-80 rounded-full bg-[#ccffcc]/70 blur-3xl" />
      <div className="container relative z-10 mx-auto px-6">
        <div className={`mx-auto max-w-3xl text-center transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#387154]">Well connected, naturally</p>
          <h2 className="mt-5 font-playfair text-5xl font-semibold tracking-tight text-[#263a32] sm:text-6xl md:text-7xl">Prime location</h2>
          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-[#79b990] to-transparent" />
          <p className="mx-auto mt-6 max-w-2xl font-montserrat text-base leading-8 text-[#506159] sm:text-lg">Strategically positioned at the heart of growth, connectivity, and future infrastructure.</p>
        </div>

        <div className={`mx-auto mt-14 max-w-6xl overflow-hidden rounded-2xl border border-[#79b990]/30 bg-white p-2 shadow-[0_24px_60px_rgba(38,58,50,0.12)] transition-all delay-150 duration-700 ${isVisible ? 'scale-100 opacity-100' : 'scale-[0.98] opacity-0'}`}>
          <img src="/map.webp" alt="Location map for Eldeco Echoes of Eden on Yamuna Expressway" className="w-full rounded-xl object-cover" />
        </div>

        <div className="mx-auto mt-8 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map(({ icon, title, distance, detail }, index) => (
            <article key={title} className={`group relative overflow-hidden rounded-2xl border border-[#79b990]/25 bg-white/75 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#79b990]/60 hover:shadow-[0_14px_28px_rgba(38,58,50,0.10)] ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`} style={{ transitionDelay: `${200 + index * 90}ms` }}>
              <div className="absolute right-0 top-0 h-20 w-20 rounded-bl-full bg-[#ccffcc]/55 transition-transform duration-500 group-hover:scale-125" />
              <div className="relative flex items-start justify-between gap-5"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#efffec] text-[#387154]"><LocationIcon icon={icon} /></span><span className="font-playfair text-2xl font-semibold text-[#387154]">{distance}</span></div>
              <h3 className="relative mt-6 font-playfair text-2xl font-semibold leading-tight text-[#263a32]">{title}</h3>
              <p className="relative mt-2 font-montserrat text-sm leading-6 text-[#506159]">{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const LocationIcon = ({ icon }) => React.createElement(icon, { size: 21, strokeWidth: 1.5 });

export default LocationSection;
