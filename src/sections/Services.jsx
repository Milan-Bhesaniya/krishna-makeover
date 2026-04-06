import React from 'react';
import { motion } from 'framer-motion';

import dtanImg from '../assets/services/dtan.jpg';
import eyebrowImg from '../assets/services/eyebrow.jpg';
import facialImg from '../assets/services/Facial.jpg';
import hairImg from '../assets/services/hair.jpg';
import waxImg from '../assets/services/wax.jpg';

const services = [
  {
    title: 'Facial',
    subtitle: 'Glow Renewal',
    image: facialImg,
    className: 'aspect-[4/5]',
  },
  {
    title: 'Hair',
    subtitle: 'Style & Care',
    image: hairImg,
    className: 'aspect-[4/5]',
  },
  {
    title: 'Wax',
    subtitle: 'Smooth Silk',
    image: waxImg,
    className: 'aspect-[4/5]',
  },
  {
    title: 'Eyebrow',
    subtitle: 'Perfect Arch',
    image: eyebrowImg,
    className: 'aspect-[4/5]',
  },
  {
    title: 'D-Tan',
    subtitle: 'Brighten & Restore',
    image: dtanImg,
    className: 'aspect-[4/5] md:col-span-2 md:aspect-auto',
  },
];

const Services = () => {
    return (
        <section className="py-16 max-w-5xl mx-auto px-6" id="services">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-semibold text-on-surface mb-4">Our Signature Services</h2>
                <p className="text-lg text-on-surface/50 max-w-2xl mx-auto">Meticulously curated treatments for your complete transformation.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {services.map((service, index) => (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className={`relative group overflow-hidden rounded-xl shadow-sm ${service.className}`}
                    >
                        <img 
                            alt={service.title} 
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                            src={service.image}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                        <div className="absolute bottom-6 left-6">
                            <h3 className="text-white text-xl md:text-2xl font-medium tracking-wide">{service.title}</h3>
                            <p className="text-white/70 text-xs mt-1 uppercase tracking-widest">{service.subtitle}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Services;
