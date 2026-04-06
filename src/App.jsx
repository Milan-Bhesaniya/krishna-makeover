import React from 'react';
import MobileBottomNav from './components/MobileBottomNav';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Gallery from './sections/Gallery';
import WhyChooseUs from './sections/WhyChooseUs';
import Pricing from './sections/Pricing';
import Contact from './sections/Contact';

import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <Services />
        <Gallery />
        <WhyChooseUs />
        <Pricing />
        <Contact />
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}

export default App;
