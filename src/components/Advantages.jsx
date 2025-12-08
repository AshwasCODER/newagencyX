import React from 'react';
import { Clock, Shield, Award, Zap, Heart, Headphones } from 'lucide-react';
import './Advantages.css';

const advantages = [
    { icon: <Clock size={28} />, title: "Fast Delivery", desc: "We respect deadlines and deliver quality work on time." },
    { icon: <Shield size={28} />, title: "Secure Systems", desc: "Security is built into every line of code we write." },
    { icon: <Award size={28} />, title: "Award Winning", desc: "Recognized by industry leaders for design excellence." },
    { icon: <Zap size={28} />, title: "High Performance", desc: "Optimized for speed, SEO, and user retention." },
    { icon: <Heart size={28} />, title: "User Centric", desc: "We design with empathy for your target audience." },
    { icon: <Headphones size={28} />, title: "24/7 Support", desc: "We are always here to help you grow." }
];

const Advantages = () => {
    return (
        <section className="advantages-section">
            <div className="container">
                <div className="advantages-content">
                    <div className="adv-text">
                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '20px' }}>
                            Why Choose <span className="gradient-text">AgencyX?</span>
                        </h2>
                        <p className="section-subtitle" style={{ textAlign: 'left', margin: '0' }}>
                            We combine creativity with technical expertise to deliver results that matter.
                        </p>
                        <div className="adv-highlight">
                            <h3>100% Satisfaction Guarantee</h3>
                            <p>We don't stop until you love it.</p>
                        </div>
                    </div>

                    <div className="adv-grid">
                        {advantages.map((adv, index) => (
                            <div className="adv-card" key={index}>
                                <div className="adv-icon">{adv.icon}</div>
                                <h3>{adv.title}</h3>
                                <p>{adv.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Advantages;
