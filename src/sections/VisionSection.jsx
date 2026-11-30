import React from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const VisionSection = () => {
  const [ref, isVisible] = useScrollAnimation();
  const reveal = isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0';

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#efffec] py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full border border-[#79b990]/35" />
      <div className="container relative z-10 mx-auto px-6">
        <div className={`grid items-start gap-10 transition-all duration-700 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 ${reveal}`}>
          <div className="lg:pt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#387154]">Designed with restraint</p>
            <h2 className="mt-5 font-playfair text-5xl font-semibold leading-[0.98] tracking-[-0.03em] text-[#263a32] sm:text-6xl">Less noise.<br /><em className="font-normal">More living.</em></h2>
            <p className="mt-7 max-w-sm font-montserrat text-base leading-8 text-[#506159]">Echoes of Eden is shaped around the rare luxury of space, calm, and small details that improve everyday life.</p>
            <div className="mt-9 h-px w-20 bg-[#79b990]" />
            <p className="mt-6 max-w-sm font-montserrat text-sm leading-7 text-[#506159]">MIVAN construction, dual-core circulation, and an IGBC Gold targeted approach bring clarity to the way the community works.</p>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_24px_60px_rgba(38,58,50,0.14)] sm:aspect-[16/10] lg:aspect-[4/5]">
              <img src="/eldeco/gallery/accolade.jpg" alt="Architecture and landscape at Eldeco Echoes of Eden" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#263a32]/55 via-transparent to-transparent" />
              <p className="absolute bottom-7 left-7 max-w-xs font-playfair text-2xl leading-tight text-white sm:bottom-9 sm:left-9 sm:text-3xl">A home that gives your day room to unfold.</p>
            </div>
            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-[#79b990]/30 bg-[#fbfff8] px-5 py-4 shadow-lg sm:-left-7 sm:px-7"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#387154]">At Sector 22D</p><p className="mt-1 font-playfair text-xl text-[#263a32]">Yamuna Expressway</p></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
