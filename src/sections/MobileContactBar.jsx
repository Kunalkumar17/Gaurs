import React from "react";
import { Phone, MessageCircle } from "lucide-react";

const MobileContactBar = () => {
  const phoneNumber = "917838486610"; 
  const whatsappMessage = "Hi, I'm interested. Please share details.";

  return (
    <div className="fixed bottom-0 left-0 w-full z-50 md:hidden">
      <div className="flex border-t border-[#79b990]/30 bg-[#fbfff8] shadow-[0_-8px_28px_rgba(38,58,50,0.12)]">

        {/* CALL BUTTON */}
        <a
          href={`tel:+${phoneNumber}`}
          className="flex w-1/2 items-center justify-center gap-2 border-r border-[#79b990]/30 py-4 text-xs font-bold uppercase tracking-[0.12em] text-[#387154]"
        >
          <Phone size={18} />
          Call Now
        </a>

        {/* WHATSAPP BUTTON */}
        <a
          href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(
            whatsappMessage
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="m-1 flex w-1/2 items-center justify-center gap-2 rounded-lg bg-[#ccffcc] py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#263a32]"
        >
          <MessageCircle size={18} />
          WhatsApp
        </a>
      </div>
    </div>
  );
};

export default MobileContactBar;
