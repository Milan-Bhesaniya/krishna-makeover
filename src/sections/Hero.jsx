import React from 'react';
import { motion } from 'framer-motion';
import { CONTACT, toTelHref, toWhatsAppHref } from '../config/contact';
import logoImg from '../assets/logo.png';

const Hero = () => {
  return (
    <section id="top" className="py-24 md:py-32 flex flex-col items-center text-center max-w-4xl mx-auto px-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-4"
      >
        <img src={logoImg} alt="KBS Logo" className="h-28 md:h-52 w-auto object-contain" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-4xl md:text-7xl font-semibold text-on-surface leading-tight tracking-tight px-4"
      >
        Krishna Makeover
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-2xl md:text-3xl text-primary font-display italic"
      >
        'Where Beauty Meets Perfection'
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-base md:text-lg text-on-surface/60 max-w-xl mx-auto leading-relaxed"
      >
        Experience a sanctuary of elegance and renewal. We combine traditional artistry with modern techniques to unveil your most radiant self in a serene boutique environment.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="flex flex-col md:flex-row gap-6 pt-4 w-full justify-center px-6"
      >
        <a
          className="bg-primary-container text-on-primary px-10 py-4 rounded-full text-sm font-medium flex items-center justify-center gap-2 hover:bg-primary transition-all shadow-lg shadow-primary-container/20 min-w-[200px]"
          href={toWhatsAppHref(CONTACT.whatsappPhone, "Hi Krishna Makeover, I'd like to book an appointment.")}
          target="_blank"
          rel="noreferrer"
        >
          <span className="material-symbols-outlined text-lg">chat</span> WhatsApp
        </a>
        <a
          className="border-2 border-primary-container text-primary px-10 py-4 rounded-full text-sm font-medium flex items-center justify-center gap-2 hover:bg-primary-container/5 transition-all min-w-[200px]"
          href={toTelHref(CONTACT.phones[0])}
        >
          <span className="material-symbols-outlined text-lg">call</span> Call Now
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
