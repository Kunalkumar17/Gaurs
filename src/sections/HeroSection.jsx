import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';

const heroImages = [
  { src: '/eldeco/gallery/hero.jpg', alt: 'Artistic impression of Eldeco Echoes of Eden residences' },
  { src: '/eldeco/gallery/courtyard.jpg', alt: 'Artistic impression of landscaped residences at Eldeco Echoes of Eden' },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);
  const phoneNumber = '917408816734';
  const whatsappMessage = 'Hi, I Need the Brochure';

  useEffect(() => {
    const interval = setInterval(() => setCurrentSlide((slide) => (slide + 1) % heroImages.length), 6000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (event) => {
    setFormData((currentData) => ({ ...currentData, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '' });
  };

  return (
    <>
    <section className="relative min-h-[680px] overflow-hidden bg-[#292522] text-white sm:min-h-[760px] lg:min-h-screen">
      {heroImages.map((image, index) => (
        <div key={image.src} className={`absolute inset-0 transition-opacity duration-[1600ms] ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
          <img src={image.src} alt={image.alt} className={`h-full w-full object-cover object-center transition-transform duration-[7000ms] ${index === currentSlide ? 'scale-105' : 'scale-100'}`} />
        </div>
      ))}

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,23,20,0.76)_0%,rgba(18,23,20,0.42)_47%,rgba(18,23,20,0.12)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/55 to-transparent" />
      <div className="pointer-events-none absolute left-[10%] top-1/4 h-48 w-48 rounded-full border border-[#ccffcc]/30" />

      <div className="relative z-10 mx-auto grid min-h-[680px] max-w-7xl items-center gap-10 px-6 pb-16 pt-32 sm:min-h-[760px] sm:px-12 lg:min-h-screen lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)] lg:gap-16 lg:px-16">
        <div className="max-w-3xl">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#ccffcc]"><span className="h-px w-10 bg-[#ccffcc]" /> Sector 22D · Yamuna Expressway</p>
          <h1 className="font-playfair text-5xl font-semibold leading-[0.98] tracking-[-0.03em] sm:text-6xl md:text-7xl lg:text-8xl">A slower life,<br /><em className="font-normal text-[#ccffcc]">beautifully lived.</em></h1>
          <p className="mt-7 max-w-xl font-montserrat text-base font-light leading-8 text-white/85 sm:text-lg">Introducing thoughtfully crafted 3 BR VRV air-conditioned homes, surrounded by calm, green possibility.</p>
          <p className="mt-5 font-playfair text-2xl font-semibold text-[#ccffcc] sm:text-3xl">Starting from ₹1.6 Cr*</p>
          <p className="mt-5 font-montserrat text-xs font-medium uppercase tracking-[0.14em] text-white/75">UP RERA: UPRERAPRJ125342/02/2026</p>


          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="inline-flex max-w-md items-center gap-3 rounded-xl border border-[#ccffcc]/35 bg-[#263a32]/45 px-4 py-3 font-montserrat backdrop-blur-sm"><span className="font-playfair text-2xl font-semibold text-[#ccffcc]">30:70</span><span className="text-xs leading-5 text-white/85">Pay 30% now and the remaining 70% near possession.</span></div>
            <a href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#ccffcc] px-7 text-xs font-bold uppercase tracking-[0.15em] text-[#263a32] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_14px_30px_rgba(204,255,204,0.24)]"><Download size={16} /> Download brochure</a>
          </div>
        </div>

        <form id="contact-form" onSubmit={handleSubmit} className="hidden w-full max-w-md rounded-2xl border border-white/25 bg-[#263a32]/75 p-5 shadow-[0_20px_55px_rgba(0,0,0,0.22)] backdrop-blur-md lg:block lg:justify-self-end lg:p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ccffcc]">Get more details</p>
          <h2 className="mt-3 font-playfair text-3xl font-semibold leading-tight text-white">Find your place in Eden.</h2>
          <p className="mt-3 font-montserrat text-sm leading-6 text-white/75">Share your details and our team will contact you shortly.</p>
          <div className="mt-6 grid gap-3">
            <label className="sr-only" htmlFor="hero-name">Full name</label>
            <input id="hero-name" type="text" name="name" placeholder="Full Name" required autoComplete="name" value={formData.name} onChange={handleChange} className="h-10 min-w-0 rounded-xl border border-white/20 bg-white px-4 font-montserrat text-sm text-[#263a32] outline-none placeholder:text-[#506159] focus:border-[#ccffcc] focus:ring-2 focus:ring-[#ccffcc]" />
            <label className="sr-only" htmlFor="hero-email">Email address</label>
            <input id="hero-email" type="email" name="email" placeholder="Email Address" required autoComplete="email" value={formData.email} onChange={handleChange} className="h-10 min-w-0 rounded-xl border border-white/20 bg-white px-4 font-montserrat text-sm text-[#263a32] outline-none placeholder:text-[#506159] focus:border-[#ccffcc] focus:ring-2 focus:ring-[#ccffcc]" />
            <label className="sr-only" htmlFor="hero-phone">Phone number</label>
            <input id="hero-phone" type="tel" name="phone" placeholder="Phone Number" required autoComplete="tel" value={formData.phone} onChange={handleChange} className="h-10 min-w-0 rounded-xl border border-white/20 bg-white px-4 font-montserrat text-sm text-[#263a32] outline-none placeholder:text-[#506159] focus:border-[#ccffcc] focus:ring-2 focus:ring-[#ccffcc]" />
            <label className="flex cursor-pointer items-start gap-3 pt-1 font-montserrat text-xs leading-5 text-white/75"><input required type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-[#ccffcc]" /><span>I agree to the <a href="/privacy-policy" className="font-semibold text-[#ccffcc] underline underline-offset-2 hover:text-white">Privacy Policy</a> and consent to being contacted about Eldeco Echoes of Eden.</span></label>
            <button type="submit" className="mt-1 h-12 rounded-xl bg-[#ccffcc] px-6 text-xs font-bold uppercase tracking-[0.14em] text-[#263a32] transition hover:bg-white hover:shadow-md">{submitted ? 'Thank you!' : 'Submit'}</button>
          </div>
        </form>
      </div>

      <div className="absolute bottom-7 left-6 right-6 z-10 flex items-end justify-between sm:bottom-10 sm:left-12 sm:right-12 lg:left-16 lg:right-16">
        <a href="#contact-form" className="hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-[#ccffcc] sm:inline-flex"><ArrowDown size={16} /> Enquire now</a>
        <div className="ml-auto flex gap-2" aria-label="Hero image navigation">
          {heroImages.map((image, index) => <button key={image.src} type="button" aria-label={`Show image ${index + 1}`} onClick={() => setCurrentSlide(index)} className={`h-1.5 rounded-full transition-all duration-300 ${index === currentSlide ? 'w-10 bg-[#ccffcc]' : 'w-4 bg-white/50 hover:bg-white'}`} />)}
        </div>
      </div>
    </section>
    <section className="bg-[#efffec] px-6 py-8 lg:hidden">
      <form onSubmit={handleSubmit} className="mx-auto w-full max-w-md rounded-2xl border border-[#79b990]/35 bg-white p-5 shadow-[0_14px_30px_rgba(38,58,50,0.10)] sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#387154]">Get more details</p>
        <h2 className="mt-3 font-playfair text-3xl font-semibold leading-tight text-[#263a32]">Find your place in Eden.</h2>
        <p className="mt-3 font-montserrat text-sm leading-6 text-[#506159]">Share your details and our team will contact you shortly.</p>
        <div className="mt-6 grid gap-3">
          <label className="sr-only" htmlFor="mobile-hero-name">Full name</label>
          <input id="mobile-hero-name" type="text" name="name" placeholder="Full Name" required autoComplete="name" value={formData.name} onChange={handleChange} className="h-12 min-w-0 rounded-xl border border-[#79b990]/35 bg-white px-4 font-montserrat text-sm text-[#263a32] outline-none placeholder:text-[#506159] focus:border-[#387154] focus:ring-2 focus:ring-[#ccffcc]" />
          <label className="sr-only" htmlFor="mobile-hero-email">Email address</label>
          <input id="mobile-hero-email" type="email" name="email" placeholder="Email Address" required autoComplete="email" value={formData.email} onChange={handleChange} className="h-12 min-w-0 rounded-xl border border-[#79b990]/35 bg-white px-4 font-montserrat text-sm text-[#263a32] outline-none placeholder:text-[#506159] focus:border-[#387154] focus:ring-2 focus:ring-[#ccffcc]" />
          <label className="sr-only" htmlFor="mobile-hero-phone">Phone number</label>
          <input id="mobile-hero-phone" type="tel" name="phone" placeholder="Phone Number" required autoComplete="tel" value={formData.phone} onChange={handleChange} className="h-12 min-w-0 rounded-xl border border-[#79b990]/35 bg-white px-4 font-montserrat text-sm text-[#263a32] outline-none placeholder:text-[#506159] focus:border-[#387154] focus:ring-2 focus:ring-[#ccffcc]" />
          <label className="flex cursor-pointer items-start gap-3 pt-1 font-montserrat text-xs leading-5 text-[#506159]"><input required type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-[#387154]" /><span>I agree to the <a href="/privacy-policy" className="font-semibold text-[#387154] underline underline-offset-2 hover:text-[#263a32]">Privacy Policy</a> and consent to being contacted about Eldeco Echoes of Eden.</span></label>
          <button type="submit" className="mt-1 h-12 rounded-xl bg-[#ccffcc] px-6 text-xs font-bold uppercase tracking-[0.14em] text-[#263a32] transition hover:bg-[#b7f5b7] hover:shadow-md">{submitted ? 'Thank you!' : 'Submit'}</button>
        </div>
      </form>
    </section>
    </>
  );
};

export default HeroSection;
