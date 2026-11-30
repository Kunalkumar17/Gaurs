import React, { useEffect, useRef, useState } from 'react'

const AmenitiesSection = () => {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const targetProgress = useRef(0);
  const displayedProgress = useRef(0);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const handleScroll = () => {
      if (!desktopQuery.matches || !containerRef.current) {
        targetProgress.current = 0;
        return;
      }
      const el = containerRef.current;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      targetProgress.current = Math.min(Math.max(-rect.top / total, 0), 1);
    };

    const handleResize = () => handleScroll();
    let frameId;
    const animate = () => {
      const next = displayedProgress.current + (targetProgress.current - displayedProgress.current) * 0.12;
      displayedProgress.current = Math.abs(targetProgress.current - next) < 0.0005 ? targetProgress.current : next;
      setProgress(displayedProgress.current);
      frameId = requestAnimationFrame(animate);
    };

    handleScroll();
    animate();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  // The final card ends at 3,240px. Keeping only a small visual gutter after it
  // makes the horizontal journey end with the final amenity, not empty canvas.
  const trackWidth = Math.max(window.innerWidth, 3400);
  const translate = -progress * Math.max(0, trackWidth - window.innerWidth);

  return (
    <section
    id='specifications'
      ref={containerRef}
      className="relative bg-[#e7e5df] lg:h-[300vh]"
    >
      <div className="pt-20  pb-0 text-center">
    <h2 className="text-5xl md:text-6xl font-[Cormorant_Garamond] font-semibold text-gray-900 tracking-wide">
      Curated Lifestyle Amenities
    </h2>

    <div className="w-16 h-[1px] bg-gray-400 mx-auto mt-6 mb-6"></div>

    <p className="text-gray-600 font-[Inter] text-sm tracking-widest uppercase">
      Designed For Elevated Living
    </p>
  </div>
      
      <div className="sticky top-0 hidden h-screen overflow-hidden lg:block">
      <div
        className="relative h-full will-change-transform"
        style={{
        width: `${trackWidth}px`,
        transform: `translate3d(${translate}px, 0, 0)`
      }}
      >

  {/* ---------------- HERO 1 ---------------- */}
  <div className="absolute left-[750px] top-[18vh]">
    <div className="w-[400px] h-[400px] rounded-[24px] overflow-hidden shadow-lg">
      <img src="/eldeco/gallery/swimming-pool.jpg" alt="Artistic impression of the swimming pool" className="w-full h-full object-cover" />
    </div>
    <div className="mt-6 max-w-[360px]">
      <h3 className="text-2xl font-serif text-gray-800 mb-2">
        Swimming Pool
      </h3>
      <p className="text-sm text-gray-600 leading-relaxed">
        Artistic impression from the Eldeco Echoes of Eden sales deck.
      </p>
      <div className="mt-4 w-10 h-[1px] bg-gray-800"></div>
    </div>
  </div>

  {/* ---------------- HERO 2 ---------------- */}
  <div className="absolute left-[2250px] top-[18vh]">
    <div className="w-[400px] h-[400px] rounded-[24px] overflow-hidden shadow-lg">
      <img src="/eldeco/gallery/gym.jpg" alt="Artistic impression of the gym" className="w-full h-full object-cover" />
    </div>
    <div className="mt-6 max-w-[360px]">
      <h3 className="text-2xl font-serif text-gray-800 mb-2">
        The Sculpt Gym
      </h3>
      <p className="text-sm text-gray-600 leading-relaxed">
        A modern fitness sanctuary equipped with premium facilities
        and thoughtfully curated interiors.
      </p>
      <div className="mt-4 w-10 h-[1px] bg-gray-800"></div>
    </div>
  </div>

  {/* ---------------- SMALL FLOATING ITEMS ---------------- */}

  {[
    { left: 100, top: "18vh", img: "/eldeco/gallery/amphitheatre.jpg", name: "Amphitheatre", desc: "Artistic impression from the sales deck." },
    { left: 400, top: "45vh", img: "/eldeco/gallery/kids-play-room.jpg", name: "Kids Play Room", desc: "Artistic impression from the sales deck." },
    { left: 1350, top: "25vh", img: "/eldeco/gallery/kids-play-area.jpg", name: "Kids Play Area", desc: "Artistic impression from the sales deck." },
    { left: 1650, top: "45vh", img: "/eldeco/gallery/club.jpg", name: "Club", desc: "Artistic impression from the sales deck." },
    { left: 1950, top: "18vh", img: "/eldeco/gallery/basketball.jpg", name: "Basketball", desc: "Artistic impression from the sales deck." },
    { left: 2750, top: "50vh", img: "/eldeco/gallery/game-room.jpg", name: "Game Room", desc: "Artistic impression from the sales deck." },
    { left: 3050, top: "25vh", img: "/eldeco/gallery/multipurpose-hall.jpg", name: "Multipurpose Hall", desc: "Artistic impression from the sales deck." }
  ].map((item, i) => (
    <div
      key={i}
      className="absolute"
      style={{ left: `${item.left}px`, top: item.top }}
    >
      <div className="w-[190px] h-[220px] rounded-[18px] overflow-hidden shadow-sm">
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="mt-4 max-w-[200px]">
        <h4 className="font-serif text-base text-gray-800">
          {item.name}
        </h4>
        <p className="text-xs text-gray-600 mt-1 leading-relaxed">
          {item.desc}
        </p>
      </div>
    </div>
  ))}

</div>
</div>
      <div className="grid gap-5 px-5 pb-16 sm:grid-cols-2 lg:hidden">
        {[
          { img: '/eldeco/gallery/swimming-pool.jpg', name: 'Swimming Pool', desc: 'Artistic impression from the Eldeco Echoes of Eden sales deck.' },
          { img: '/eldeco/gallery/gym.jpg', name: 'The Sculpt Gym', desc: 'A modern fitness sanctuary equipped with premium facilities.' },
          { img: '/eldeco/gallery/amphitheatre.jpg', name: 'Amphitheatre', desc: 'Artistic impression from the sales deck.' },
          { img: '/eldeco/gallery/kids-play-room.jpg', name: 'Kids Play Room', desc: 'Artistic impression from the sales deck.' },
          { img: '/eldeco/gallery/kids-play-area.jpg', name: 'Kids Play Area', desc: 'Artistic impression from the sales deck.' },
          { img: '/eldeco/gallery/club.jpg', name: 'Club', desc: 'Artistic impression from the sales deck.' },
          { img: '/eldeco/gallery/basketball.jpg', name: 'Basketball', desc: 'Artistic impression from the sales deck.' },
          { img: '/eldeco/gallery/game-room.jpg', name: 'Game Room', desc: 'Artistic impression from the sales deck.' },
          { img: '/eldeco/gallery/multipurpose-hall.jpg', name: 'Multipurpose Hall', desc: 'Artistic impression from the sales deck.' },
        ].map((item) => (
          <article key={item.name} className="overflow-hidden rounded-2xl border border-[#79b990]/25 bg-white/70 shadow-sm">
            <img src={item.img} alt={item.name} className="aspect-[4/3] w-full object-cover" loading="lazy" />
            <div className="p-5"><h3 className="font-playfair text-xl font-semibold text-[#263a32]">{item.name}</h3><p className="mt-2 text-sm leading-6 text-[#506159]">{item.desc}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default AmenitiesSection
