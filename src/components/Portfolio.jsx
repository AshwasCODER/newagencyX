import React from 'react';
import { ExternalLink } from 'lucide-react';
import './Portfolio.css';

const projects = [
    {
        title: "Fintech Dashboard",
        category: "UI/UX Design",
        image: "/p-fintech.png",
        tags: ["Figma", "React", "Dashboard"]
    },
    {
        title: "EcoFashion Brand",
        category: "Branding & Web",
        image: "/p-eco.png",
        tags: ["Shopify", "Branding", "GSAP"]
    },
    {
        title: "Crypto Exchange App",
        category: "Mobile App",
        image: "/p-crypto.png",
        tags: ["Flutter", "iOS", "Android"]
    },
    {
        title: "Tech Conference 2024",
        category: "Web Development",
        image: "/p-tech.png",
        tags: ["Next.js", "Event", "Animation"]
    },
    {
        title: "Wanderlust Travel App",
        category: "Mobile App",
        image: "/p-travel.jpg",
        tags: ["Rect Native", "Travel", "Maps"]
    },
    {
        title: "QuickEats Delivery",
        category: "UI/UX Design",
        image: "/p-food.jpg",
        tags: ["Figma", "Prototyping", "Food"]
    }
];

const Portfolio = () => {
    return (
        <section className="portfolio-section" id="portfolio">
            <div className="container">
                <div className="portfolio-header">
                    <div>
                        <h2 className="section-title" style={{ textAlign: 'left' }}>Selected <span className="gradient-text">Works</span></h2>
                        <p className="section-subtitle" style={{ margin: '0', textAlign: 'left' }}>
                            A showcase of our best projects.
                        </p>
                    </div>
                    <a href="#" className="btn btn-outline" style={{ alignSelf: 'center' }}>View All Projects</a>
                </div>

                <div className="portfolio-grid">
                    {projects.map((project, index) => (
                        <div className="portfolio-card" key={index}>
                            <div className="portfolio-image-container">
                                <img src={project.image} alt={project.title} className="portfolio-img" />
                                <div className="portfolio-overlay">
                                    <a href="#" className="view-btn"><ExternalLink /></a>
                                </div>
                            </div>
                            <div className="portfolio-content">
                                <div className="portfolio-tags">
                                    {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                                </div>
                                <h3>{project.title}</h3>
                                <p>{project.category}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
