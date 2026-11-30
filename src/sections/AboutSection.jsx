import React from "react";
import { Building2, Clock3, MapPin, Users } from "lucide-react";
import useScrollAnimation from "../hooks/useScrollAnimation";

const legacyStats = [
  { number: "200+", label: "Landmark projects", icon: Building2 },
  { number: "40+", label: "Years of trust", icon: Clock3 },
  { number: "30,000+", label: "Happy families", icon: Users },
  { number: "20+", label: "Cities across India", icon: MapPin },
];

const projects = [
  { image: "/eldeco/gallery/accolade.jpg", title: "Eldeco Accolade", place: "Sohna, Gurugram" },
  { image: "/eldeco/gallery/courtyard.jpg", title: "Eldeco Live by the Greens", place: "Noida" },
  { image: "/eldeco/gallery/LiveByTheGreens.jpg", title: "Eldeco Centre", place: "Noida" },
  { image: "/eldeco/gallery/peaksResidences.jpg", title: "Eldeco The Greens", place: "Lucknow" },
];

const AboutSection = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section
      ref={ref}
      id="aboutus"
      className="relative overflow-hidden bg-[#f3e6c9] py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-emerald-900/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full border border-emerald-900/10" />
      <div className="absolute inset-0 opacity-[0.045] bg-[url('/pattern.png')] bg-cover" />

      <div className="container mx-auto px-6 relative z-10">
        <div className={`mx-auto max-w-3xl text-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-emerald-800">A legacy of considered living</p>
          <h2 className="font-playfair text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl md:text-7xl">Eldeco Legacy</h2>
          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-emerald-700 to-transparent" />
          <p className="mt-7 font-montserrat text-base leading-8 text-gray-700 sm:text-lg">For over four decades, Eldeco has shaped homes and neighbourhoods where every detail makes life feel a little more effortless.</p>
        </div>

        <div
          className={`mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-emerald-950/10 bg-white/45 shadow-[0_18px_55px_rgba(23,61,53,0.08)] backdrop-blur-sm md:grid-cols-4 transition-all delay-100 duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {legacyStats.map(({ number, label, icon }) => (
            <div key={label} className="group border-b border-emerald-950/10 p-5 text-center last:border-b-0 even:border-l even:border-emerald-950/10 md:border-b-0 md:border-l md:first:border-l-0 md:even:border-l md:p-7">
              {React.createElement(icon, { "aria-hidden": true, className: "mx-auto mb-4 h-5 w-5 text-emerald-800 transition-transform duration-300 group-hover:-translate-y-1", strokeWidth: 1.5 })}
              <p className="font-playfair text-3xl font-bold leading-none text-emerald-900 sm:text-4xl">{number}</p>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-600 sm:text-xs">{label}</p>
            </div>
          ))}
        </div>

        <div className={`mt-20 grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16 transition-all delay-200 duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="rounded-2xl border border-[#79b990]/40 bg-[#efffec] p-8 text-[#263a32] shadow-xl sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#387154]">Luxury by Eldeco</p>
            <h3 className="mt-5 font-playfair text-4xl font-semibold leading-tight sm:text-5xl">An address in harmony with its surroundings.</h3>
            <div className="mt-8 flex items-start gap-4 border-t border-[#79b990]/40 pt-6"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#387154]" strokeWidth={1.5} /><p className="font-montserrat text-sm leading-6 text-[#506159]">Echoes of Eden, Sector 22D<br />Yamuna Expressway, Greater Noida</p></div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-800">Our philosophy</p>
            <h3 className="mt-4 font-playfair text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">Spaces made for the life you imagine.</h3>
            <p className="mt-5 max-w-xl font-montserrat text-base leading-8 text-gray-700">From enduring architecture to generous green spaces, our homes bring together thoughtful planning and a quiet sense of belonging.</p>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-900"><span>Thoughtful design</span><span className="text-emerald-700/50">•</span><span>Enduring value</span><span className="text-emerald-700/50">•</span><span>Connected communities</span></div>
          </div>
        </div>

        <div className={`mt-24 transition-all delay-300 duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-800">A selection of our work</p><h3 className="mt-3 font-playfair text-3xl font-semibold text-gray-900 sm:text-4xl">Marquee projects</h3></div><p className="max-w-xs font-montserrat text-sm leading-6 text-gray-600">Homes and communities crafted around the people who live in them.</p></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((project) => (
              <article key={project.title} className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-emerald-950 shadow-md">
                <img src={project.image} alt={project.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white"><p className="font-playfair text-xl font-semibold">{project.title}</p><p className="mt-1 text-xs tracking-wide text-white/70">{project.place}</p></div>
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
