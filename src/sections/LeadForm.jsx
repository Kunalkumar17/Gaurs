import { useState } from "react";

const LeadForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    console.log("Form Submitted:", formData);

    // 👉 send to backend / email / CRM here

    setTimeout(() => {
      setLoading(false);
      alert("Submitted successfully!");
      setFormData({ name: "", email: "", phone: "" });
    }, 1000);
  };

  return (
    <div id="contact-form" className="w-full scroll-mt-24 border-b border-[#79b990]/20 bg-[#fbfff8] px-4 py-4 sm:px-6 sm:py-6">
      <div className="mx-auto w-full max-w-7xl rounded-2xl border border-[#79b990]/25 bg-[#efffec]/70 p-5 shadow-[0_10px_30px_rgba(38,58,50,0.06)] sm:p-8">
        
        <h2 className="mb-2 text-center font-playfair text-3xl font-semibold text-[#263a32] sm:text-4xl">
          Get More Details
        </h2>

        <p className="mb-6 text-center text-sm text-[#506159] sm:mb-8 sm:text-base">
          Fill the form and our team will contact you shortly.
        </p>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-4 gap-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            value={formData.name}
            onChange={handleChange}
            className="h-12 rounded-xl border border-[#79b990]/35 bg-white px-4 text-sm outline-none focus:border-[#387154] focus:ring-2 focus:ring-[#ccffcc]"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            value={formData.email}
            onChange={handleChange}
            className="h-12 rounded-xl border border-[#79b990]/35 bg-white px-4 text-sm outline-none focus:border-[#387154] focus:ring-2 focus:ring-[#ccffcc]"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            required
            value={formData.phone}
            onChange={handleChange}
            className="h-12 rounded-xl border border-[#79b990]/35 bg-white px-4 text-sm outline-none focus:border-[#387154] focus:ring-2 focus:ring-[#ccffcc]"
          />

          <button
            type="submit"
            disabled={loading}
            className="h-12 rounded-xl bg-[#ccffcc] px-4 text-xs font-bold uppercase tracking-[0.14em] text-[#263a32] transition hover:bg-white hover:shadow-md"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeadForm;
