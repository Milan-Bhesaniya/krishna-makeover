import React from 'react';
import { motion } from 'framer-motion';

const Pricing = () => {
    return (
        <section className="py-24 max-w-5xl mx-auto px-6" id="pricing">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-semibold text-on-surface mb-2">Our Menu</h2>
                <p className="text-lg text-on-surface/50">Transparent pricing for premium indulgence.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 items-start">
                {/* Facial */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="p-8 md:p-12 rounded-xl bg-surface-container-lowest shadow-soft border border-outline-variant/10"
                >
                    <div className="flex items-center gap-3 mb-10">
                        <span className="material-symbols-outlined text-primary text-3xl">face</span>
                        <h3 className="text-2xl font-semibold font-serif">Facial</h3>
                    </div>
                    <div className="space-y-4">
                        {[
                            { name: 'O3+ With Hydra', price: '₹800' },
                            { name: 'OXY Life', price: '₹600' },
                            { name: 'Frutie', price: '₹400' },
                            { name: 'Cleanup', price: '₹300' }
                        ].map((item, i) => (
                            <div key={i} className="flex justify-between items-center py-2 border-b border-surface-container last:border-0">
                                <span className="text-base text-on-surface/80">{item.name}</span>
                                <span className="text-base font-bold text-primary tracking-tight">{item.price}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
                
                {/* Hair */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="p-8 md:p-12 rounded-xl bg-surface-container-lowest shadow-soft border border-outline-variant/10"
                >
                    <div className="flex items-center gap-3 mb-10">
                        <span className="material-symbols-outlined text-primary text-3xl">content_cut</span>
                        <h3 className="text-2xl font-semibold font-serif">Hair</h3>
                    </div>
                    <div className="space-y-4">
                        {[
                            { name: 'Hair Colour (Herbal)', price: '₹500' },
                            { name: 'Permanent Hair Colour (L\'Oreal)', price: '₹900' },
                            { name: 'Keratin Hair Spa', price: '₹500' },
                            { name: 'Staining', price: '₹500' },
                            { name: 'Hair Cut', price: '₹300' },
                            { name: 'Manicure - Pedicure', price: '₹1200 - 1500' }
                        ].map((item, i) => (
                            <div key={i} className="flex justify-between items-center py-2 border-b border-surface-container last:border-0">
                                <span className="text-base text-on-surface/80">{item.name}</span>
                                <span className="text-base font-bold text-primary tracking-tight">{item.price}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Eyebrow */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="p-8 md:p-12 rounded-xl bg-surface-container-lowest shadow-soft border border-outline-variant/10"
                >
                    <div className="flex items-center gap-3 mb-10">
                        <span className="material-symbols-outlined text-primary text-3xl">face_retouching_natural</span>
                        <h3 className="text-2xl font-semibold font-serif">Eyebrow</h3>
                    </div>
                    <div className="space-y-4">
                        {[
                            { name: 'Eyebrow Trending', price: '₹40' },
                            { name: 'Wax Eyebrow', price: '₹80' },
                            { name: 'Under Arms', price: '₹30' },
                            { name: 'Upper Lips', price: '₹20' }
                        ].map((item, i) => (
                            <div key={i} className="flex justify-between items-center py-2 border-b border-surface-container last:border-0">
                                <span className="text-base text-on-surface/80">{item.name}</span>
                                <span className="text-base font-bold text-primary tracking-tight">{item.price}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* D-Tan & Shiner */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="p-8 md:p-12 rounded-xl bg-surface-container-lowest shadow-soft border border-outline-variant/10"
                >
                    <div className="flex items-center gap-3 mb-10">
                        <span className="material-symbols-outlined text-primary text-3xl">flare</span>
                        <h3 className="text-2xl font-semibold font-serif">D-Tan & Shiner</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="text-xs uppercase tracking-wider text-on-surface/50">
                                <tr className="border-b border-surface-container">
                                    <th className="py-2 font-medium">Type</th>
                                    <th className="py-2 font-medium text-center">Face</th>
                                    <th className="py-2 font-medium text-center">Neck</th>
                                    <th className="py-2 font-medium text-center">Full Body</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-surface-container">
                                {[
                                    { type: 'D-Tan', face: '₹100', neck: '₹150', full: '₹300' },
                                    { type: 'Shiner', face: '₹80', neck: '₹120', full: '₹240' }
                                ].map((row, i) => (
                                    <tr key={i}>
                                        <td className="py-3 text-on-surface/80">{row.type}</td>
                                        <td className="py-3 text-center font-bold text-primary">{row.face}</td>
                                        <td className="py-3 text-center font-bold text-primary">{row.neck}</td>
                                        <td className="py-3 text-center font-bold text-primary">{row.full}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                {/* Waxing */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="md:col-span-2 p-8 md:p-12 rounded-xl bg-surface-container-lowest shadow-soft border border-outline-variant/10"
                >
                    <div className="flex items-center gap-3 mb-10">
                        <span className="material-symbols-outlined text-primary text-3xl">spa</span>
                        <h3 className="text-2xl font-semibold font-serif">Waxing</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="text-xs uppercase tracking-wider text-on-surface/50">
                                <tr className="border-b border-surface-container">
                                    <th className="py-2 font-medium">Type</th>
                                    <th className="py-2 font-medium text-center">Hand</th>
                                    <th className="py-2 font-medium text-center">Half Leg</th>
                                    <th className="py-2 font-medium text-center">Full Leg</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-surface-container">
                                {[
                                    { type: 'Gel Wax', hand: '₹80', half: '₹120', full: '₹120' },
                                    { type: 'Cream Wax', hand: '₹100', half: '₹110', full: '₹130' },
                                    { type: 'Brazilian Wax', hand: '₹120', half: '₹140', full: '₹150' },
                                    { type: 'Reka Wax', hand: '₹120', half: '₹140', full: '₹150' }
                                ].map((row, i) => (
                                    <tr key={i}>
                                        <td className="py-3 text-on-surface/80">{row.type}</td>
                                        <td className="py-3 text-center font-bold text-primary">{row.hand}</td>
                                        <td className="py-3 text-center font-bold text-primary">{row.half}</td>
                                        <td className="py-3 text-center font-bold text-primary">{row.full}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Pricing;
