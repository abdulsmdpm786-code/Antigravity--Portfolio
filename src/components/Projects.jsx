import React from 'react';
import { Folder, Github, ExternalLink } from 'lucide-react';
import '../styles/Projects.css';

const Projects = () => {
    const projects = [
        {
            title: "Task Management System",
            description: "A full-stack collaborative task management application with real-time updates.",
            tech: ["React", "Node.js", "Socket.io", "MongoDB"],
            github: "https://github.com",
            link: "https://example.com"
        },
        {
            title: "E-Commerce Dashboard",
            description: "Admin dashboard for managing products, orders, and analytics for an online store.",
            tech: ["Next.js", "Tailwind CSS", "Recharts", "PostgreSQL"],
            github: "https://github.com",
            link: "https://example.com"
        },
        {
            title: "Personal Portfolio v1",
            description: "A clean, responsive portfolio website built to showcase creative work and skills.",
            tech: ["HTML5", "SASS", "JavaScript", "GSAP"],
            github: "https://github.com",
            link: "https://example.com"
        },
        {
            title: "AI Image Generator",
            description: "Web application that uses Open AI API to generate images based on user prompts.",
            tech: ["React", "Express", "OpenAI API", "Cloudinary"],
            github: "https://github.com",
            link: "https://example.com"
        },
        {
            title: "Travel Vlog Edit",
            description: "Cinematic travel video editing showcasing color grading and sound design skills.",
            tech: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
            github: "",
            link: "https://youtube.com"
        },
        {
            title: "Social Media Campaign",
            description: "Designed a series of social media graphics for a tech conference.",
            tech: ["Photoshop", "Illustrator", "Canva"],
            github: "",
            link: "https://behance.net"
        }
    ];

    return (
        <section id="projects" className="projects-section">
            <div className="section-header">
                <h2 className="section-title">Some Things I've Built</h2>
                <div className="section-line"></div>
            </div>

            <div className="projects-grid">
                {projects.map((project, index) => (
                    <div className="project-card" key={index}>
                        <div className="project-top">
                            <Folder size={40} className="folder-icon" />
                            <div className="project-links">
                                {project.github && (
                                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                                        <Github size={20} />
                                    </a>
                                )}
                                <a href={project.link} target="_blank" rel="noopener noreferrer">
                                    <ExternalLink size={20} />
                                </a>
                            </div>
                        </div>

                        <h3 className="project-title">{project.title}</h3>
                        <p className="project-description">{project.description}</p>

                        <ul className="project-tech-list">
                            {project.tech.map((tech, idx) => (
                                <li key={idx}>{tech}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
