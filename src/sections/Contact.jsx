import React from 'react';
import { motion } from 'framer-motion';
import { CONTACT, toTelHref, toWhatsAppHref } from '../config/contact';

const Contact = () => {
    return (
        <section className="py-24 max-w-xl mx-auto px-6 text-center space-y-10" id="contact">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-semibold text-on-surface"
            >
                Visit Us
            </motion.h2>
            <div className="space-y-4">
                <motion.a
                    href={toTelHref(CONTACT.phones[0])}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="block text-2xl text-on-surface font-semibold tracking-tight hover:text-primary transition-colors"
                >
                    {CONTACT.phones[0]}
                </motion.a>

                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-on-surface/60 mt-6 leading-relaxed max-w-xs mx-auto text-sm"
                >
                    {CONTACT.address.split(',').map((part, i) => (
                        <React.Fragment key={i}>
                            {part.trim()}
                            {i < CONTACT.address.split(',').length - 1 && <br />}
                        </React.Fragment>
                    ))}
                </motion.p>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="flex justify-center gap-10"
            >
                <a className="text-primary hover:scale-110 transition-transform flex flex-col items-center gap-2" href={CONTACT.instagramUrl} target="_blank" rel="noreferrer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface/40">Instagram</p>
                </a>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col sm:flex-row gap-6 pt-6 justify-center"
            >
                <a className="bg-primary-container text-on-primary px-8 py-3.5 rounded-full text-sm font-medium min-w-[180px] flex items-center justify-center gap-2 hover:bg-primary transition-all shadow-md" href={toWhatsAppHref(CONTACT.whatsappPhone, "Hi Krishna Makeover, I'd like to book an appointment.")} target="_blank" rel="noreferrer">
                    <span className="material-symbols-outlined text-lg">chat</span> WhatsApp
                </a>
                <a className="border-2 border-primary-container text-primary px-8 py-3.5 rounded-full text-sm font-medium min-w-[180px] flex items-center justify-center gap-2 hover:bg-primary-container/5 transition-all" href={toTelHref(CONTACT.phones[0])}>
                    <span className="material-symbols-outlined text-lg">call</span> Call Now
                </a>
            </motion.div>
        </section>
    );
};

export default Contact;
