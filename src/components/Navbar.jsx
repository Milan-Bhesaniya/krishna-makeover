import React from 'react';
import logoImg from '../assets/logo.png';

const Navbar = () => {
    return (
        <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
            <nav className="flex justify-between items-center max-w-5xl mx-auto px-6 h-20">
                <div className="flex items-center gap-3">
                    <img src={logoImg} alt="KBS Logo" className="h-10 w-auto object-contain" />
                    <div className="font-display text-xl md:text-2xl tracking-tight text-on-surface truncate max-w-[180px] sm:max-w-none">
                        Krishna Makeover
                    </div>
                </div>
                
                <div className="hidden md:flex items-center gap-8">
                    <a className="text-on-surface/70 hover:text-primary transition-colors text-sm font-medium" href="#services">Services</a>
                    <a className="text-on-surface/70 hover:text-primary transition-colors text-sm font-medium" href="#gallery">Gallery</a>
                    <a className="text-on-surface/70 hover:text-primary transition-colors text-sm font-medium" href="#pricing">Pricing</a>
                    <a className="text-on-surface/70 hover:text-primary transition-colors text-sm font-medium" href="#about">About</a>
                    <a className="text-on-surface/70 hover:text-primary transition-colors text-sm font-medium" href="#contact">Contact</a>
                </div>

                <button className="hidden md:block bg-primary-container text-on-primary px-6 py-2.5 rounded-full text-sm font-medium min-w-[140px] hover:bg-primary transition-all duration-300">
                    Book Now
                </button>
            </nav>
        </header>
    );
};

export default Navbar;
