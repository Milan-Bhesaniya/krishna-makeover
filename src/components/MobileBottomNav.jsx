import React from 'react';
import { CONTACT, toTelHref, toWhatsAppHref } from '../config/contact';

const MobileBottomNav = () => {
    return (
        <div className="md:hidden fixed inset-x-0 bottom-6 z-50 flex justify-center pointer-events-none px-6">
            <nav className="w-full max-w-sm pointer-events-auto bg-surface/80 backdrop-blur-xl border border-primary/10 shadow-soft-lg rounded-full px-2 py-1.5 flex justify-around items-center">
                <a
                    href={toTelHref(CONTACT.phones[0])}
                    className="flex flex-col items-center justify-center gap-1 p-2 text-on-surface/40 hover:text-primary transition-colors"
                >
                    <span className="material-symbols-outlined text-xl">call</span>
                    <span className="text-[9px] font-bold uppercase tracking-widest leading-none">Call</span>
                </a>

                <a
                    href={CONTACT.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center justify-center gap-1 p-2 text-on-surface/40 hover:text-primary transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-0.5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                    <span className="text-[9px] font-bold uppercase tracking-widest leading-none">IG</span>
                </a>

                <a
                    href={toWhatsAppHref(CONTACT.whatsappPhone, "Hi Krishna Makeover, I'd like to book an appointment.")}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center justify-center gap-1 p-2 text-primary hover:scale-105 transition-all"
                >
                    <span className="material-symbols-outlined text-xl">chat</span>
                    <span className="text-[9px] font-bold uppercase tracking-widest leading-none">Book</span>
                </a>
            </nav>
        </div>
    );
};

export default MobileBottomNav;
