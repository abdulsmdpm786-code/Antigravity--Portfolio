import React from 'react';
import { Code, Video, PenTool, Mic, Users, Smartphone } from 'lucide-react';
import '../styles/Services.css';

const Services = () => {
    const services = [
        {
            title: "Web Development",
            description: "Building fast, responsive, and scalable web applications using the MERN stack (MongoDB, Express, React, Node.js).",
            icon: <Code size={40} />
        },
        {
            title: "Video Editing",
            description: "Professional video editing for YouTube, social media, and events. Specializing in cinematic cuts and color grading.",
            icon: <Video size={40} />
        },
        {
            title: "Graphic Design",
            description: "Creating visually stunning graphics for social media, branding, and marketing materials.",
            icon: <PenTool size={40} />
        },
        {
            title: "Public Speaking",
            description: "Delivering engaging talks on technology, software development, and motivation at conferences and meetups.",
            icon: <Mic size={40} />
        },
        {
            title: "Mentorship",
            description: "Guiding aspiring developers through their coding journey with personalized roadmaps and code reviews.",
            icon: <Users size={40} />
        },
        {
            title: "App Development",
            description: "Developing cross-platform mobile applications using React Native for iOS and Android.",
            icon: <Smartphone size={40} />
        }
    ];

    return (
        <section id="services" className="services-section">
            <div className="section-header">
                <h2 className="section-title">Services</h2>
                <div className="section-line"></div>
            </div>

            <div className="services-grid">
                {services.map((service, index) => (
                    <div className="service-card" key={index}>
                        <div className="service-icon">
                            {service.icon}
                        </div>
                        <h3 className="service-title">{service.title}</h3>
                        <p className="service-description">{service.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
