import React from 'react';
import { motion } from 'framer-motion';

import { fadeUpContainer, fadeUpItem, viewportOnce } from '../motion/presets';

const SectionHeader = ({ eyebrow, title, description }) => {
  return (
    <motion.div
      className="mx-auto max-w-3xl text-center"
      variants={fadeUpContainer}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {eyebrow ? (
        <motion.div className="eyebrow" variants={fadeUpItem(0)}>
          {eyebrow}
        </motion.div>
      ) : null}
      <motion.h2 className="heading-2 mt-3" variants={fadeUpItem(0.02)}>
        {title}
      </motion.h2>
      {description ? (
        <motion.p className="mt-5 text-dark/70" variants={fadeUpItem(0.04)}>
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
};

export default SectionHeader;

