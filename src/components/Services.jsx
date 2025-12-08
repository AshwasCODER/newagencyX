import React from 'react';
import { Palette, Globe, Smartphone, BarChart, Search, PenTool, Video, Share2, ShoppingCart, Cloud } from 'lucide-react';
import './Services.css';

const services = [
    {
        icon: <Globe size={32} />,
        title: "Web Development",
        desc: "Blazing fast, SEO-optimized websites built with React and modern tech."
    },
    {
        icon: <Palette size={32} />,
        title: "UI/UX Design",
        desc: "Intuitive and beautiful interfaces that users love to engage with."
    },
    {
        icon: <Smartphone size={32} />,
        title: "App Development",
        desc: "Native and cross-platform mobile apps for iOS and Android."
    },
    {
        icon: <BarChart size={32} />,
        title: "Digital Marketing",
        desc: "Data-driven strategies to grow your audience and revenue."
    },
    {
        icon: <Search size={32} />,
        title: "SEO Optimization",
        desc: "Rank higher on Google and drive organic traffic to your business."
    },
    {
        icon: <PenTool size={32} />,
        title: "Branding",
        desc: "Memorable logos and brand identities that tell your story."
    },
    {
        icon: <Video size={32} />,
        title: "Content Creation",
        desc: "Engaging video and visual content to tell your brand's story."
    },
    {
        icon: <Share2 size={32} />,
        title: "Social Media",
        desc: "Strategic management to build community and engagement."
    },
    {
        icon: <ShoppingCart size={32} />,
        title: "E-commerce",
        desc: "Robust online stores that drive sales and conversion."
    },
    {
        icon: <Cloud size={32} />,
        title: "Cloud Solutions",
        desc: "Scalable cloud infrastructure for modern applications."
    }
];

const Services = () => {
    return (
        <section className="services-section" id="services">
            <div className="container">
                <h2 className="section-title">Our <span className="gradient-text">Expertise</span></h2>
                <p className="section-subtitle">
                    We provide a full range of digital services to help you scale.
                </p>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div className="service-card" key={index}>
                            <div className="service-icon">
                                {service.icon}
                            </div>
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                            <a href="#contact" className="service-link">Learn More &rarr;</a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
