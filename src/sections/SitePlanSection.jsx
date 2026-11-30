import React, { useState } from "react";
import useScrollAnimation from "../hooks/useScrollAnimation";
import Form from "../components/Form";

const SitePlanSection = () => {
  const [ref, isVisible] = useScrollAnimation();
  const [showForm, setShowForm] = useState(false);

  return (
    <section ref={ref} id="site-plan" className="py-20 bg-[#f4f2ee] overflow-hidden">
      {showForm && <Form onClose={() => setShowForm(false)} />}
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="font-playfair text-5xl md:text-6xl font-bold text-gray-900">Site Plan</h2>
          <div className="w-20 h-[2px] bg-amber-600 mx-auto mt-6 mb-6" />
          <p className="text-gray-600">Explore the thoughtfully planned setting at Eldeco Echoes of Eden.</p>
        </div>

        <div className={`relative max-w-5xl mx-auto overflow-hidden rounded-3xl shadow-2xl transition-all duration-1000 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
          <img src="/eldeco/site-plan.png" alt="Blurred preview of the Eldeco Echoes of Eden site plan" className="w-full h-auto blur-xs scale-105" />
          <div className="absolute inset-0 bg-[#263a32]/25 flex items-center justify-center p-6">
            <button type="button" onClick={() => setShowForm(true)} className="bg-white text-[#263a32] px-7 py-4 font-semibold uppercase tracking-widest text-sm shadow-lg hover:bg-[#ccffcc] hover:text-[#263a32] transition-colors rounded-lg">
              View Site Plan
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SitePlanSection;
