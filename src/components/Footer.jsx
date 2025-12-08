import React from 'react';
import { Twitter, Instagram, Linkedin, Facebook } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h3>Agency<span className="text-highlight">X</span></h3>
                        <p>We build digital products that help brands grow.</p>
                    </div>

                    <div className="footer-links">
                        <h4>Company</h4>
                        <a href="#about">About</a>
                        <a href="#services">Services</a>
                        <a href="#careers">Careers</a>
                        <a href="#contact">Contact</a>
                    </div>

                    <div className="footer-links">
                        <h4>Services</h4>
                        <a href="#">Web Design</a>
                        <a href="#">Development</a>
                        <a href="#">Marketing</a>
                        <a href="#">Branding</a>
                    </div>

                    <div className="footer-social">
                        <h4>Follow Us</h4>
                        <div className="social-icons">
                            <a href="#"><Twitter size={20} /></a>
                            <a href="#"><Instagram size={20} /></a>
                            <a href="#"><Linkedin size={20} /></a>
                            <a href="#"><Facebook size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2024 AgencyX. All rights reserved.</p>
                    <div className="footer-legal">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
