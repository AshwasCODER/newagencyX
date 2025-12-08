import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Advantages from './components/Advantages';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';

import Cursor from './components/Cursor';

function App() {
    return (
        <>
            <Cursor />
            <Navbar />
            <main>
                <Hero />
                <About />
                <Services />
                <Portfolio />
                <Advantages />
                <Testimonials />
                <Pricing />
                <Contact />
            </main>
            <Footer />
        </>
    );
}

export default App;
