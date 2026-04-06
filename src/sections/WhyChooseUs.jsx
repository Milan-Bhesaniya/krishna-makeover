import React from 'react';
import { motion } from 'framer-motion';

const WhyChooseUs = () => {
    return (
        <section className="py-24 max-w-3xl mx-auto px-6 text-center space-y-8" id="about">
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-semibold text-on-surface"
            >
                Our Philosophy
            </motion.h2>
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-xl text-on-surface/50 italic italic text-gray-500"
            >
                "Excellence in every stroke, care in every touch."
            </motion.p>
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-base text-on-surface/60 leading-relaxed space-y-6"
            >
                <p>At Krishna Makeover, we believe that beauty is an art form. Founded on the principles of uncompromising hygiene, premium professionalism, and the highest quality products, we strive to create a sanctuary where every client feels like royalty.</p>
                <p>Our team of expert stylists and aestheticians are dedicated to providing personalized treatments that cater to your unique needs, ensuring that you leave our doors feeling refreshed, confident, and perfectly radiant.</p>
            </motion.div>
            <div className="grid grid-cols-3 gap-8 pt-8">
                <div className="flex flex-col items-center">
                    <span className="material-symbols-outlined text-primary text-4xl mb-3">sanitizer</span>
                    <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-on-surface">Hygiene First</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="material-symbols-outlined text-primary text-4xl mb-3">workspace_premium</span>
                    <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-on-surface">Premium Products</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="material-symbols-outlined text-primary text-4xl mb-3">badge</span>
                    <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-on-surface">Expert Team</span>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
