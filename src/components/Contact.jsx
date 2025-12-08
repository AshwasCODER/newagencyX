import React from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section className="contact-section" id="contact">
            <div className="container">
                <div className="contact-wrapper">
                    <div className="contact-info">
                        <h2 className="section-title" style={{ textAlign: 'left' }}>Let's Work <span className="gradient-text">Together</span></h2>
                        <p className="contact-text">
                            Have a project in mind? We'd love to hear about it. Send us a message and we'll reply within 24 hours.
                        </p>

                        <div className="contact-details">
                            <div className="contact-item">
                                <div className="c-icon"><Mail /></div>
                                <div>
                                    <h4>Email Us</h4>
                                    <p>hello@agencyx.com</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="c-icon"><Phone /></div>
                                <div>
                                    <h4>Call Us</h4>
                                    <p>+1 (555) 123-4567</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="c-icon"><MapPin /></div>
                                <div>
                                    <h4>Visit Us</h4>
                                    <p>123 Creative Studio,<br />Tech City, NY 10001</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-container">
                        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <label>Name</label>
                                <input type="text" placeholder="John Doe" />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" placeholder="john@example.com" />
                            </div>
                            <div className="form-group">
                                <label>Service Interested</label>
                                <select>
                                    <option>Web Design</option>
                                    <option>Development</option>
                                    <option>Branding</option>
                                    <option>Marketing</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Message</label>
                                <textarea rows="4" placeholder="Tell us about your project..."></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                                Send Message <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
