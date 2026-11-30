import { useState } from 'react';
import Form from '../components/Form';

const homes = [
  { title: '3 BHK', size: '1550 sq ft', price: '₹1.99 Cr*', image: '/eldeco/plans/floor-plan-3bhk-2t.png' },
  { title: '3 BHK, larger', size: '1850 sq ft', price: 'On request', image: '/eldeco/plans/floor-plan-3bhk-3t.png' },
];

const PriceSection = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <section id="price" className="scroll-mt-24 bg-[#efffec] px-6 py-16 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#387154]">Pricing</p>
          <h2 className="mt-4 font-playfair text-4xl font-semibold leading-tight text-[#263a32] sm:text-5xl">Find the home that fits your life.</h2>
          <p className="mt-4 font-montserrat text-sm leading-7 text-[#506159] sm:text-base">Thoughtfully crafted 3 BHK homes at Eldeco Echoes of Eden.</p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {homes.map((home) => (
            <article key={home.title} className="rounded-[1.5rem] border border-[#79b990]/30 bg-white p-6 shadow-[0_12px_30px_rgba(38,58,50,0.06)] sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-playfair text-3xl font-semibold text-[#263a32]">{home.title}</h3>
                <span className="rounded-full bg-[#ccffcc] px-3 py-1 text-xs font-bold text-[#387154]">30:70 plan</span>
              </div>
              <div className="relative mt-6 h-40 overflow-hidden rounded-xl bg-[#edf2e9]">
                <img src={home.image} alt={`${home.title} floor plan available on request`} className="h-full w-full scale-110 object-cover blur-[6px]" />
                <div className="absolute inset-0 grid place-items-center bg-white/15 text-center font-montserrat text-sm font-semibold text-[#263a32]">⌗ Floor plan on request</div>
              </div>
              <dl className="mt-5 divide-y divide-[#79b990]/25 font-montserrat text-sm">
                <div className="flex items-center justify-between gap-4 py-3"><dt className="text-[#506159]">Size</dt><dd className="font-bold text-[#263a32]">{home.size}</dd></div>
                <div className="flex items-center justify-between gap-4 py-3"><dt className="text-[#506159]">Price</dt><dd className="text-xl font-bold text-[#263a32]">{home.price}</dd></div>
                <div className="flex items-center justify-between gap-4 py-3"><dt className="text-[#506159]">Availability</dt><dd className="font-bold text-[#263a32]">Limited</dd></div>
              </dl>
              <button type="button" onClick={() => setIsFormOpen(true)} className="mt-6 flex h-13 w-full items-center justify-center rounded-xl bg-[#ccffcc] px-4 text-center text-sm font-semibold text-[#263a32] transition hover:bg-[#b7f5b7]">View price</button>
            </article>
          ))}

          <article className="flex min-h-[430px] flex-col rounded-[1.5rem] bg-[#263a32] p-7 text-white shadow-[0_12px_30px_rgba(38,58,50,0.16)] sm:p-8">
            <p className="font-playfair text-6xl font-semibold leading-none text-[#ccffcc]">30:70</p>
            <h3 className="mt-5 font-playfair text-3xl font-semibold leading-tight">Pay 30% now, 70% near possession</h3>
            <p className="mt-5 font-montserrat text-sm leading-7 text-white/75">Book your home with 30% of the price and pay the remaining 70% near possession. Ask your advisor for the full schedule and eligibility.</p>
            <p className="mt-5 font-montserrat text-xs leading-5 text-white/60">*Offer terms and conditions apply.</p>
            <button type="button" onClick={() => setIsFormOpen(true)} className="mt-auto flex h-13 w-full items-center justify-center rounded-xl bg-[#ccffcc] px-4 text-center text-sm font-semibold text-[#263a32] transition hover:bg-white">View payment plan</button>
          </article>
        </div>
      </div>
      {isFormOpen && <Form onClose={() => setIsFormOpen(false)} title="Request pricing details" description="Share your details and our team will send you the price sheet and payment-plan information." submitLabel="Send me the price sheet" />}
    </section>
  );
};

export default PriceSection;
