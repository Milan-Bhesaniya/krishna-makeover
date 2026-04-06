import React from 'react';
import { motion } from 'framer-motion';

import bridalImg from '../assets/gallery/bridal.jpg';
import bridalFacialImg from '../assets/gallery/Bridal_facial.jpg';
import bridalHairImg from '../assets/gallery/Bridal_hair.jpg';
import facePackImg from '../assets/gallery/face_pack.jpg';
import hairFinishImg from '../assets/gallery/hair_finish.jpg';
import hairStylingImg from '../assets/gallery/hair_styling.jpg';

const items = [
    { key: 'g1', image: bridalImg, alt: 'Bridal Glow' },
    { key: 'g2', image: bridalFacialImg, alt: 'Facial Care' },
    { key: 'g3', image: bridalHairImg, alt: 'Hair Styling' },
    { key: 'g4', image: facePackImg, alt: 'Natural Packs' },
    { key: 'g5', image: hairFinishImg, alt: 'Hair Finish' },
    { key: 'g6', image: hairStylingImg, alt: 'Styling Session' },
];

const Gallery = () => {
    return (
        <section className="py-16 bg-surface-container-low" id="gallery">
            <div className="max-w-5xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-semibold text-on-surface mb-4">The Gallery</h2>
                    <p className="text-lg text-on-surface/50 italic">Witness the Art of Beauty</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {items.map((item, index) => (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-lg transition-all"
                        >
                            <img 
                                src={item.image} 
                                alt={item.alt} 
                                className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105" 
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
