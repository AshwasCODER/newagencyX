import React, { useState, useEffect } from 'react';
import { Menu, X, Rocket } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container nav-content">
                <a href="#" className="logo">
                    <Rocket className="logo-icon" />
                    <span>Agency<span className="text-highlight">X</span></span>
                </a>

                <div className="desktop-menu">
                    <a href="#about">About</a>
                    <a href="#services">Services</a>
                    <a href="#portfolio">Work</a>
                    <a href="#testimonials">Reviews</a>
                    <a href="#contact" className="btn btn-primary btn-sm">Let's Talk</a>
                </div>

                <button
                    className="mobile-toggle"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="mobile-menu">
                        <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
                        <a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
                        <a href="#portfolio" onClick={() => setIsMobileMenuOpen(false)}>Work</a>
                        <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)}>Reviews</a>
                        <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="btn btn-primary">Let's Talk</a>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
