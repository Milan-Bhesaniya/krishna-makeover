import React from 'react';
import { motion } from 'framer-motion';

import SectionHeader from '../components/SectionHeader';
import { fadeUpContainer, fadeUpItem, hoverCard, viewportOnce } from '../motion/presets';

const Card = ({ title, description, icon }) => (
  <motion.div className="card group" variants={fadeUpItem()} whileHover={hoverCard}>
    <div className="bg-primary bg-opacity-10 w-14 h-14 flex items-center justify-center rounded-lg mb-6 group-hover:bg-primary transition-colors">
      <div className="text-primary group-hover:text-white transition-colors">
        {icon}
      </div>
    </div>
    <h3 className="heading-3 mb-4">{title}</h3>
    <p className="text-gray-500 leading-relaxed">
      {description}
    </p>
  </motion.div>
);

const Features = () => {
  const features = [
    {
      title: 'Bridal Makeup',
      description: 'Photo-ready looks with premium products and long-lasting finish.',
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: 'Facial Results',
      description: 'Customized skincare for instant glow and visible improvement.',
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: 'Hair Styling',
      description: 'Cuts, spa, styling and finishing — tailored to your face and occasion.',
      icon: (
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-light">
      <div className="section">
        <div className="mb-16">
          <SectionHeader
            eyebrow="Highlights"
            title="What we're loved for"
            description="Elegant looks, clean results, and a calm premium experience."
          />
        </div>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={fadeUpContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {features.map((feature, idx) => (
            <Card key={idx} {...feature} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
