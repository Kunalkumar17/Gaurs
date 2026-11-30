import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { eldecoProject as project } from "../data/eldecoProject";

const SectionHeading = ({ eyebrow, title, copy }) => (
  <div className="max-w-3xl mx-auto text-center mb-12">
    {eyebrow && <p className="text-xs uppercase tracking-[0.28em] text-[#a67f3e] mb-4">{eyebrow}</p>}
    <h2 className="font-playfair text-4xl sm:text-5xl lg:text-6xl leading-tight text-stone-900">{title}</h2>
    {copy && <p className="mt-5 text-stone-600 leading-relaxed">{copy}</p>}
  </div>
);

const EldecoExperience = () => {
  const [activePlan, setActivePlan] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const plan = project.floorPlans[activePlan];

  useEffect(() => {
    const close = (event) => event.key === "Escape" && setLightbox(null);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  const moveGallery = (direction) => {
    if (!lightbox?.gallery) return;
    const next = (lightbox.index + direction + project.amenities.length) % project.amenities.length;
    setLightbox({ gallery: true, index: next });
  };

  const lightboxImage = lightbox?.gallery ? project.amenities[lightbox.index] : lightbox?.plan ? plan : null;

  return (
    <>
      <section id="top" className="relative min-h-[760px] md:min-h-screen flex items-end overflow-hidden bg-stone-900">
        <img src={project.hero.image} alt="Artistic impression of Eldeco Echoes of Eden residences" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/20" />
        <div className="relative max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-16 pb-20 sm:pb-28 text-white">
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#d8b873] mb-5">{project.hero.eyebrow}</p>
          <h1 className="font-playfair text-5xl sm:text-6xl lg:text-8xl max-w-4xl leading-[.95]">{project.hero.title}</h1>
          <p className="mt-7 max-w-xl text-base sm:text-lg text-white/85 leading-relaxed">{project.hero.description}</p>
          <a href="#enquire" className="inline-flex items-center gap-3 mt-9 border border-white/70 px-6 py-3 text-sm uppercase tracking-[0.15em] hover:bg-white hover:text-stone-900 transition-colors">Explore the project <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section id="about" className="bg-[#f6f1e8] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <SectionHeading eyebrow="Design meets global standards" title="Planning that works quietly, every day." copy="Echoes of Eden brings an internationally informed design approach to refined living." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-l border-t border-[#d9c7a6]">
            {project.designHighlights.map((item) => <div key={item} className="p-6 sm:p-8 border-r border-b border-[#d9c7a6] text-stone-700 leading-relaxed">{item}</div>)}
          </div>
        </div>
      </section>

      <section className="bg-[#1f2d2c] py-16 sm:py-20 text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <p className="text-center text-xs uppercase tracking-[0.28em] text-[#d8b873] mb-9">Eldeco legacy</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-9">
            {project.legacy.map(([value, label]) => <div key={label} className="text-center border-white/15 lg:border-r last:border-0"><strong className="block font-playfair text-4xl sm:text-5xl text-[#e4ca95]">{value}</strong><span className="block mt-2 text-xs uppercase tracking-[0.18em] text-white/70">{label}</span></div>)}
          </div>
        </div>
      </section>

      <section id="location" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <SectionHeading eyebrow="Yamuna Expressway" title="A location shaped by connection and growth." />
          <div className="grid lg:grid-cols-[1.2fr_.8fr] gap-10 items-start">
            <img src="/eldeco/location-map.png" alt="Location map for Eldeco Echoes of Eden on Yamuna Expressway" className="w-full border border-stone-200 shadow-xl" loading="lazy" />
            <div className="bg-[#1f2d2c] text-white p-7 sm:p-9">
              <h3 className="font-playfair text-3xl mb-7">Location highlights</h3>
              <dl className="space-y-4">
                {project.locationDistances.map(([place, distance]) => <div key={place} className="flex gap-4 justify-between border-b border-white/15 pb-3 text-sm"><dt className="text-white/75">{place}</dt><dd className="font-semibold whitespace-nowrap">{distance}</dd></div>)}
              </dl>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {project.regionalGrowth.map((item) => <p key={item} className="border-l-2 border-[#a67f3e] pl-4 text-stone-700">{item}</p>)}
          </div>
        </div>
      </section>

      <section id="features" className="py-20 sm:py-28 bg-[#eee6d8]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 grid lg:grid-cols-2 gap-12 items-center">
          <img src="/eldeco/gallery/courtyard.jpg" alt="Artistic impression of landscaped residences at Eldeco Echoes of Eden" className="w-full aspect-[4/3] object-cover" loading="lazy" />
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#a67f3e] mb-4">Apartment features</p>
            <h2 className="font-playfair text-4xl sm:text-5xl text-stone-900 mb-8">Thoughtful details, naturally connected.</h2>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4 text-stone-700">
              {project.apartmentFeatures.map((item) => <li key={item} className="border-t border-[#cfbd9b] pt-3 leading-relaxed">{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section id="amenities" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <SectionHeading eyebrow="Artistic impressions" title="Spaces for the everyday and everything beyond it." copy="Project and club amenities presented in the sales deck." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {project.amenities.map((amenity, index) => <button key={amenity.title} onClick={() => setLightbox({ gallery: true, index })} className="group text-left overflow-hidden bg-stone-900 relative aspect-[16/10] focus:outline-none focus:ring-2 focus:ring-[#a67f3e]">
              <img src={amenity.image} alt={amenity.alt} className="w-full h-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
              <span className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 to-transparent text-white font-playfair text-2xl">{amenity.title}</span>
            </button>)}
          </div>
          <div className="grid md:grid-cols-2 gap-10 mt-16">
            <div><h3 className="font-playfair text-3xl text-stone-900 mb-5">Project amenities</h3><div className="flex flex-wrap gap-2">{project.projectAmenities.map((item) => <span key={item} className="px-3 py-2 bg-[#f6f1e8] text-sm text-stone-700">{item}</span>)}</div></div>
            <div><h3 className="font-playfair text-3xl text-stone-900 mb-5">Club amenities</h3><div className="flex flex-wrap gap-2">{project.clubAmenities.map((item) => <span key={item} className="px-3 py-2 bg-[#f6f1e8] text-sm text-stone-700">{item}</span>)}</div></div>
          </div>
        </div>
      </section>

      <section id="site-plan" className="py-20 sm:py-28 bg-[#f6f1e8]"><div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16"><SectionHeading eyebrow="Site plan" title="A considered landscape for life outdoors." /><img src="/eldeco/site-plan.png" alt="Site plan of Eldeco Echoes of Eden" className="max-w-5xl mx-auto w-full shadow-xl border border-stone-200" loading="lazy" /></div></section>

      <section id="floor-plans" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <SectionHeading eyebrow="Floor plans" title="3 BHK homes, designed for clarity." />
          <div className="flex flex-wrap justify-center gap-3 mb-8">{project.floorPlans.map((item, index) => <button key={item.key} onClick={() => setActivePlan(index)} className={`px-5 py-3 text-sm tracking-wide border ${activePlan === index ? "bg-[#1f2d2c] text-white border-[#1f2d2c]" : "border-stone-300 text-stone-700"}`}>{item.label}</button>)}</div>
          <div className="grid lg:grid-cols-[1fr_.42fr] gap-10 items-center bg-[#f6f1e8] p-5 sm:p-8">
            <button onClick={() => setLightbox({ plan: true })} className="bg-white focus:outline-none focus:ring-2 focus:ring-[#a67f3e]"><img src={plan.image} alt={plan.alt} className="w-full h-auto" /></button>
            <div><h3 className="font-playfair text-4xl text-stone-900">{plan.label}</h3><p className="mt-3 text-stone-600">Select the plan image to view it at a larger size.</p><ul className="mt-8 space-y-3 text-stone-700">{plan.details.map((detail) => <li key={detail} className="border-t border-[#cfbd9b] pt-3">{detail}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <section id="enquire" className="bg-[#1f2d2c] py-20 text-white"><div className="max-w-4xl mx-auto px-6 text-center"><p className="text-xs uppercase tracking-[0.28em] text-[#d8b873]">Eldeco Echoes of Eden</p><h2 className="font-playfair text-4xl sm:text-6xl mt-5">Sector 22D, Yamuna Expressway</h2><p className="mt-6 text-white/75">For project information, please connect with the Eldeco sales team.</p></div></section>

      {lightboxImage && <div className="fixed inset-0 z-[100] bg-black/90 p-4 sm:p-10 flex items-center justify-center" role="dialog" aria-modal="true" aria-label={lightboxImage.title} onClick={() => setLightbox(null)}>
        <button className="absolute top-5 right-5 text-white p-2" onClick={() => setLightbox(null)} aria-label="Close image"><X /></button>
        {lightbox?.gallery && <button className="absolute left-3 sm:left-8 text-white p-3" onClick={(event) => { event.stopPropagation(); moveGallery(-1); }} aria-label="Previous image"><ChevronLeft size={34} /></button>}
        <img src={lightboxImage.image} alt={lightboxImage.alt} className="max-w-full max-h-full object-contain" onClick={(event) => event.stopPropagation()} />
        {lightbox?.gallery && <button className="absolute right-3 sm:right-8 text-white p-3" onClick={(event) => { event.stopPropagation(); moveGallery(1); }} aria-label="Next image"><ChevronRight size={34} /></button>}
      </div>}
    </>
  );
};

export default EldecoExperience;
