import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="container hero-container">
                <div className="hero-content fade-in">
                    <div className="hero-badge">
                        <span className="pulse"></span>
                        Accepting New Projects
                    </div>
                    <h1>
                        We Build <br />
                        <span className="gradient-text">Digital Futures</span>
                    </h1>
                    <p className="hero-description">
                        Creative websites, branding, and marketing that level up your business.
                        We turn good ideas into world-class digital experiences.
                    </p>
                    <div className="hero-buttons">
                        <a href="#contact" className="btn btn-primary">
                            Start Project <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                        </a>
                        <a href="#portfolio" className="btn btn-outline">
                            View Work <Play size={16} fill="white" style={{ marginLeft: '8px' }} />
                        </a>
                    </div>

                    <div className="hero-stats">
                        <div className="stat">
                            <span className="stat-number">100+</span>
                            <span className="stat-label">Projects</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat">
                            <span className="stat-number">98%</span>
                            <span className="stat-label">Satisfaction</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat">
                            <span className="stat-number">5yrs</span>
                            <span className="stat-label">Experience</span>
                        </div>
                    </div>
                </div>

                <div className="hero-visual fade-in" style={{ animationDelay: '0.2s' }}>
                    <div className="hero-img-container">
                        <img src="/hero.png" alt="Digital Abstract Art" className="hero-img" />
                        <div className="glow-underlay"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
