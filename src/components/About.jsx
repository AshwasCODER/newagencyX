import React from 'react';
import { Target, Users, Lightbulb, Zap } from 'lucide-react';
import './About.css';

const About = () => {
    return (
        <section className="about-section" id="about">
            <div className="container">
                <div className="about-grid">
                    <div className="about-content">
                        <h2 className="section-title" style={{ textAlign: 'left' }}>
                            We Are <span className="gradient-text">Creative Minds</span>
                        </h2>
                        <p className="about-subtitle">
                            Founded in 2020, AgencyX is a collective of designers, developers, and strategists.
                            We don't just build websites; we craft digital brands that stand out in the noise.
                        </p>

                        <div className="mission-item">
                            <div className="mission-icon"><Target size={24} /></div>
                            <div>
                                <h3>Our Mission</h3>
                                <p>To empower businesses with design-driven technology.</p>
                            </div>
                        </div>

                        <div className="mission-item">
                            <div className="mission-icon"><Lightbulb size={24} /></div>
                            <div>
                                <h3>Our Approach</h3>
                                <p>We blend aesthetics with performance for maximum impact.</p>
                            </div>
                        </div>

                        <div className="about-stat-row">
                            <div className="a-stat">
                                <h4>5+</h4>
                                <p>Years</p>
                            </div>
                            <div className="a-stat">
                                <h4>50+</h4>
                                <p>Experts</p>
                            </div>
                            <div className="a-stat">
                                <h4>150+</h4>
                                <p>Clients</p>
                            </div>
                        </div>
                    </div>

                    <div className="about-visuals">
                        <div className="visual-card main-card">
                            <img src="/about.png" alt="Creative Office" className="about-img" />
                            <div className="card-overlay">
                                <h3>Design Culture</h3>
                            </div>
                        </div>
                        <div className="visual-grid-small">
                            <div className="visual-card small-card-1">
                                <Users className="v-icon" size={32} />
                            </div>
                            <div className="visual-card small-card-2">
                                <Zap className="v-icon" size={32} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
