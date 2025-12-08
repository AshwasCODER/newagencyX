import React from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

const reviews = [
    {
        name: "Sarah Johnson",
        role: "CEO, TechFlow",
        rating: 5,
        text: "AgencyX completely transformed our brand. The team is professional, creative, and incredibly fast. Our engagement metrics have doubled since the launch."
    },
    {
        name: "Michael Chen",
        role: "Founder, StartupOne",
        rating: 5,
        text: "The best agency we've worked with. They understood our vision immediately and delivered a product that exceeded our expectations. Highly recommended!"
    },
    {
        name: "Jessica Williams",
        role: "Marketing Director, EduCorp",
        rating: 5,
        text: "Their attention to detail is unmatched. From the UI design to the seamless animations, everything is top-notch. A true partner in our success."
    }
];

const Testimonials = () => {
    return (
        <section className="testimonials-section" id="testimonials">
            <div className="container">
                <h2 className="section-title">Client <span className="gradient-text">Stories</span></h2>
                <p className="section-subtitle">
                    Don't just take our word for it. Here's what our partners say.
                </p>

                <div className="testimonials-grid">
                    {reviews.map((review, index) => (
                        <div className="review-card" key={index}>
                            <div className="stars">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
                                ))}
                            </div>
                            <p className="review-text">"{review.text}"</p>
                            <div className="reviewer-info">
                                <div className="reviewer-avatar">{review.name.charAt(0)}</div>
                                <div>
                                    <h4>{review.name}</h4>
                                    <span>{review.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
