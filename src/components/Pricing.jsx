import React from 'react';
import { Check } from 'lucide-react';
import './Pricing.css';

const plans = [
    {
        name: "Starter",
        price: "$2,500",
        desc: "Perfect for small businesses.",
        features: ["Custom Web Design", "5 Pages", "Contact Form", "Mobile Responsive", "Basic SEO"],
        highlight: false
    },
    {
        name: "Professional",
        price: "$5,000",
        desc: "For growing brands.",
        features: ["Everything in Starter", "CMS Integration", "Blog Setup", "Advanced SEO", "Social Media Integration", "1 Month Support"],
        highlight: true
    },
    {
        name: "Enterprise",
        price: "$10,000+",
        desc: "Full-scale digital transformation.",
        features: ["Everything in Professional", "Custom Web App", "E-commerce", "Priority Support", "Brand Strategy", "Analytics Dashboard"],
        highlight: false
    }
];

const Pricing = () => {
    return (
        <section className="pricing-section">
            <div className="container">
                <h2 className="section-title">Transparent <span className="gradient-text">Pricing</span></h2>
                <p className="section-subtitle">
                    Choose the plan that fits your needs. No hidden fees.
                </p>

                <div className="pricing-grid">
                    {plans.map((plan, index) => (
                        <div className={`pricing-card ${plan.highlight ? 'featured' : ''}`} key={index}>
                            {plan.highlight && <div className="popular-badge">Most Popular</div>}
                            <h3>{plan.name}</h3>
                            <div className="price">{plan.price}</div>
                            <p className="plan-desc">{plan.desc}</p>

                            <ul className="features-list">
                                {plan.features.map((feature, i) => (
                                    <li key={i}>
                                        <Check size={18} className="check-icon" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <a href="#contact" className={`btn ${plan.highlight ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%', textAlign: 'center' }}>
                                Get Started
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
