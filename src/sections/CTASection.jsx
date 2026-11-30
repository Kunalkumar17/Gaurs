import React, { useState } from 'react';
import { CalendarDays, CheckCircle2, Download, Phone } from 'lucide-react';
import useScrollAnimation from '../hooks/useScrollAnimation';

const CTASection = () => {
  const phoneNumber = '918745805409';
  const whatsappMessage = 'Hi, I Need the Brochure';
  const [ref, isVisible] = useScrollAnimation();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#f7f2e9] py-20 text-[#263a32] sm:py-28">
      <div className="pointer-events-none absolute -left-28 top-0 h-80 w-80 rounded-full bg-[#ccffcc] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-12 h-96 w-96 rounded-full border border-[#79b990]/30" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,transparent_0%,rgba(204,255,204,0.45)_50%,transparent_100%)]" />

      <div className={`container relative z-10 mx-auto grid items-center gap-12 px-6 transition-all duration-700 lg:grid-cols-[1fr_0.95fr] lg:gap-20 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#387154]">Your new chapter awaits</p>
          <h2 className="mt-5 max-w-2xl font-playfair text-5xl font-semibold leading-[1.05] sm:text-6xl">Let nature set the pace of your everyday.</h2>
          <div className="mt-7 h-px w-24 bg-gradient-to-r from-[#79b990] to-transparent" />
          <p className="mt-7 max-w-xl font-montserrat text-base leading-8 text-[#506159] sm:text-lg">Explore Eldeco Echoes of Eden at Sector 22D, Yamuna Expressway—and take the first step toward a more considered way of living.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#79b990] px-5 text-xs font-bold uppercase tracking-[0.13em] text-[#387154] transition hover:bg-[#ccffcc]/60"><Download size={15} /> Download brochure</a>
            <a href={`tel:+${phoneNumber}`} className="inline-flex h-12 items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.13em] text-[#387154] transition hover:text-[#263a32]"><Phone size={15} /> +91 87458 05409</a>
          </div>
        </div>

        <div className="rounded-2xl border border-[#79b990]/35 bg-white/80 p-6 shadow-[0_20px_45px_rgba(38,58,50,0.10)] backdrop-blur-sm sm:p-8">
          {submitted ? (
            <div className="flex min-h-[360px] flex-col items-center justify-center text-center"><span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ccffcc] text-[#387154]"><CheckCircle2 size={28} /></span><h3 className="mt-5 font-playfair text-3xl font-semibold">Visit request received</h3><p className="mt-3 max-w-sm font-montserrat text-sm leading-6 text-[#506159]">Thank you. Our team will be in touch shortly to help arrange your visit.</p></div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ccffcc] text-[#387154]"><CalendarDays size={19} /></span><div><h3 className="font-playfair text-3xl font-semibold">Schedule a visit</h3><p className="mt-1 text-sm text-[#506159]">We’ll help plan your ideal visit.</p></div></div>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <label className="sr-only" htmlFor="visit-name">Full name</label><input id="visit-name" name="name" required placeholder="Full name" className="h-12 rounded-lg border border-[#79b990]/35 bg-[#fbfff8] px-4 text-sm outline-none transition placeholder:text-[#506159]/70 focus:border-[#387154] focus:ring-2 focus:ring-[#ccffcc]" />
                <label className="sr-only" htmlFor="visit-phone">Phone number</label><input id="visit-phone" name="phone" required type="tel" placeholder="Phone number" className="h-12 rounded-lg border border-[#79b990]/35 bg-[#fbfff8] px-4 text-sm outline-none transition placeholder:text-[#506159]/70 focus:border-[#387154] focus:ring-2 focus:ring-[#ccffcc]" />
                <label className="sr-only" htmlFor="visit-email">Email address</label><input id="visit-email" name="email" required type="email" placeholder="Email address" className="h-12 rounded-lg border border-[#79b990]/35 bg-[#fbfff8] px-4 text-sm outline-none transition placeholder:text-[#506159]/70 focus:border-[#387154] focus:ring-2 focus:ring-[#ccffcc]" />
                <div className="relative sm:col-span-2">
                  <label htmlFor="visit-date" className="mb-2 flex items-center justify-between text-xs font-semibold text-[#506159]">Preferred visit date <span className="font-normal text-[#506159]/70">Optional</span></label>
                  <input id="visit-date" name="date" type="date" className="h-12 w-full min-w-0 rounded-lg border border-[#79b990]/35 bg-[#fbfff8] px-4 text-sm text-[#506159] [color-scheme:light] outline-none transition focus:border-[#387154] focus:ring-2 focus:ring-[#ccffcc]" />
                </div>
              </div>
              <label className="mt-5 flex cursor-pointer items-start gap-3 text-xs leading-5 text-[#506159]"><input required type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-[#387154]" /><span>I give my consent for the privacy policy to apply to the processing of the provided data. I give authority to the website owner and its representatives permission to contact me via phone, text, email, or WhatsApp with its offers and products.</span></label>
              <button type="submit" className="mt-6 flex h-12 w-full items-center justify-center rounded-full bg-[#ccffcc] text-xs font-bold uppercase tracking-[0.15em] text-[#263a32] transition hover:bg-[#b7f5b7] hover:shadow-[0_10px_22px_rgba(83,141,103,0.18)]">Request a visit</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default CTASection;
