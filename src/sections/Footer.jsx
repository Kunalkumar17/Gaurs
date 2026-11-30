import React from 'react';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';

const Footer = () => (
  <footer className="border-t border-[#79b990]/40 bg-[#efffec] py-14 text-[#263a32] sm:py-16">
    <div className="container mx-auto px-6">
      <div className="grid gap-12 border-b border-[#79b990]/35 pb-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.75fr_0.9fr_0.55fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#387154]">Eldeco presents</p>
          <h3 className="mt-4 font-playfair text-3xl font-semibold leading-tight sm:text-4xl">Echoes of Eden</h3>
          <p className="mt-5 max-w-sm font-montserrat text-sm leading-7 text-[#506159]">A quiet, considered address shaped for a life surrounded by possibility.</p>
          <p className="mt-4 font-montserrat text-xs font-semibold uppercase tracking-[0.12em] text-[#387154]">UP RERA: UPRERAPRJ125342/02/2026</p>
          <a href="#location" className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#387154] transition-colors hover:text-[#263a32]">Explore the location <ArrowUpRight size={15} /></a>
        </div>

        <div>
          <h4 className="font-montserrat text-xs font-bold uppercase tracking-[0.18em] text-[#263a32]">Discover</h4>
          <ul className="mt-5 space-y-3 font-montserrat text-sm text-[#506159]">
            <li><a href="#aboutus" className="transition-colors hover:text-[#387154]">About Eldeco</a></li>
            <li><a href="#floor-plans" className="transition-colors hover:text-[#387154]">Floor plans</a></li>
            <li><a href="#specifications" className="transition-colors hover:text-[#387154]">Amenities</a></li>
            <li><a href="#location" className="transition-colors hover:text-[#387154]">Location</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-montserrat text-xs font-bold uppercase tracking-[0.18em] text-[#263a32]">Visit &amp; connect</h4>
          <ul className="mt-5 space-y-4 font-montserrat text-sm leading-6 text-[#506159]">
            <li className="flex gap-3"><MapPin className="mt-1 h-4 w-4 shrink-0 text-[#387154]" />Sector 22D, Yamuna Expressway<br />Greater Noida</li>
            <li><a href="tel:+917838486610F" className="flex items-center gap-3 transition-colors hover:text-[#387154]"><Phone className="h-4 w-4 text-[#387154]" />+91 7838486610</a></li>
          </ul>
        </div>

        <div className="md:justify-self-end">
          <h4 className="font-montserrat text-xs font-bold uppercase tracking-[0.18em] text-[#263a32]">Scan to enquire</h4>
          <img src="/eldeco/qr.jpg" alt="QR code for Eldeco Echoes of Eden enquiries" className="mt-5 h-28 w-28 rounded-lg border border-[#79b990]/35 bg-white p-1" />
        </div>
      </div>

      <div className="pt-7 font-montserrat text-xs text-[#506159]">
        <p className="max-w-4xl leading-5"><span className="font-semibold text-[#263a32]">Disclaimer:</span> The content on this website is for information purposes only and does not constitute an offer to avail any service. Images are artist’s impressions.</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Ignite Innovate</p>
          <div className="flex items-center gap-4"><a href="/privacy-policy" className="font-semibold text-[#387154] transition-colors hover:text-[#263a32]">Privacy Policy</a><p>Designed for a life well lived.</p></div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
