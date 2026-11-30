import { CheckCircle2, FileText, X } from 'lucide-react';
import { useState } from 'react';

const Form = ({ onClose, title = 'Request your floor plan', description = 'Share your details and we’ll send the plan that best fits your needs.', submitLabel = 'Send me the floor plan' }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-end bg-[#263a32]/55 p-0 backdrop-blur-sm sm:items-center sm:justify-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="floor-plan-form-title">
      <div className="relative w-full max-w-lg rounded-t-[2rem] bg-[#fbfff8] p-6 shadow-[0_24px_70px_rgba(38,58,50,0.28)] sm:rounded-[2rem] sm:p-9">
        <button type="button" onClick={onClose} aria-label="Close form" className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#79b990]/35 text-[#506159] transition hover:bg-[#ccffcc] hover:text-[#263a32]"><X size={19} /></button>

        {submitted ? (
          <div className="flex min-h-[390px] flex-col items-center justify-center text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ccffcc] text-[#387154]"><CheckCircle2 size={31} /></span>
            <h3 className="mt-6 font-playfair text-4xl font-semibold text-[#263a32]">You’re all set.</h3>
            <p className="mt-3 max-w-sm font-montserrat text-sm leading-7 text-[#506159]">Thank you for your interest. Our team will be in touch shortly with the floor plan details.</p>
            <button type="button" onClick={onClose} className="mt-8 rounded-full border border-[#79b990] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#387154] transition hover:bg-[#ccffcc]">Close</button>
          </div>
        ) : (
          <>
            <div className="pr-12"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ccffcc] text-[#387154]"><FileText size={21} strokeWidth={1.5} /></span><p className="mt-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#387154]">Eldeco Echoes of Eden</p><h3 id="floor-plan-form-title" className="mt-2 font-playfair text-3xl font-semibold leading-tight text-[#263a32] sm:text-4xl">{title}</h3><p className="mt-3 font-montserrat text-sm leading-6 text-[#506159]">{description}</p></div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label htmlFor="floor-name" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#506159]">Full name</label><input id="floor-name" name="name" required autoComplete="name" placeholder="Your name" className="h-12 w-full rounded-xl border border-[#79b990]/35 bg-white px-4 text-sm outline-none transition placeholder:text-[#506159]/60 focus:border-[#387154] focus:ring-2 focus:ring-[#ccffcc]" /></div>
                <div><label htmlFor="floor-phone" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#506159]">Phone number</label><input id="floor-phone" name="phone" required type="tel" autoComplete="tel" placeholder="Your phone number" className="h-12 w-full rounded-xl border border-[#79b990]/35 bg-white px-4 text-sm outline-none transition placeholder:text-[#506159]/60 focus:border-[#387154] focus:ring-2 focus:ring-[#ccffcc]" /></div>
              </div>
              <div><label htmlFor="floor-email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#506159]">Email address</label><input id="floor-email" name="email" required type="email" autoComplete="email" placeholder="you@example.com" className="h-12 w-full rounded-xl border border-[#79b990]/35 bg-white px-4 text-sm outline-none transition placeholder:text-[#506159]/60 focus:border-[#387154] focus:ring-2 focus:ring-[#ccffcc]" /></div>
              <label className="flex cursor-pointer items-start gap-3 pt-1 text-xs leading-5 text-[#506159]"><input required type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-[#387154]" /><span>I agree to the Privacy Policy and consent to being contacted about Eldeco Echoes of Eden.</span></label>
              <button type="submit" className="mt-2 flex h-12 w-full items-center justify-center rounded-full bg-[#ccffcc] px-5 text-xs font-bold uppercase tracking-[0.15em] text-[#263a32] transition hover:bg-[#b7f5b7] hover:shadow-[0_10px_24px_rgba(83,141,103,0.18)]">{submitLabel}</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Form;
