import React, { useEffect } from 'react';
import ContactSection from '../sections/ContactSection';
import FinalCTA from '../sections/FinalCTA';

const Contact = () => {
  useEffect(() => {
    document.title = 'Contact & Admissions | AppStack Academy';
  }, []);

  return (
    <div className="pt-28 pb-20">
      {/* Banner */}
      <section className="py-14 bg-hero-glow border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="px-3.5 py-1.5 rounded-full bg-blue-50 text-[#2563EB] text-xs font-bold uppercase tracking-wider">
            GET IN TOUCH
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] mt-4 mb-4">
            Contact <span className="text-brand-gradient">AppStack Academy</span>
          </h1>
          <p className="text-base sm:text-lg text-[#64748B] max-w-2xl mx-auto leading-relaxed">
            Have questions about course tracks, batch schedules, or career guidance? Our admissions team is ready to assist you.
          </p>
        </div>
      </section>

      {/* Main Contact Section with Send an Enquiry Form */}
      <ContactSection />

      <FinalCTA />
    </div>
  );
};

export default Contact;
