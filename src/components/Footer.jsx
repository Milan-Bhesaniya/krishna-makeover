import React from 'react';
import { CONTACT } from '../config/contact';

const Footer = () => {
    return (
        <footer className="bg-surface-container-low w-full py-16 mt-20">
            <div className="flex flex-col md:flex-row justify-between items-center max-w-5xl mx-auto px-6 gap-10 text-center md:text-left">
                <div className="font-display text-2xl text-on-surface">Krishna Makeover</div>
                
                <p className="text-on-surface/40 font-body text-sm tracking-wide">
                    © {new Date().getFullYear()} Krishna Makeover. All rights reserved.
                </p>
                
                <div className="flex gap-10">
                    <a className="text-on-surface/50 hover:text-primary transition-all text-sm font-medium" href="#">Privacy</a>
                    <a className="text-on-surface/50 hover:text-primary transition-all text-sm font-medium" href="#">Terms</a>
                    <a className="text-on-surface/50 hover:text-primary transition-all text-sm font-medium" href={CONTACT.instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
