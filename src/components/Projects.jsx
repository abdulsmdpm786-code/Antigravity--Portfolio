import React, { useState, useEffect } from 'react';
import { Folder, Github, ExternalLink, Image as ImageIcon, Camera } from 'lucide-react';
import '../styles/Projects.css';

const Projects = () => {
    // Coding Projects (GitHub Repos)
    const codingProjects = [
        {
            title: "Travel Web App",
            description: "A comprehensive travel companion application.",
            tech: ["React", "API Integration", "CSS"],
            github: "https://github.com/abdulsmdpm786-code/Travel-Web-App",
            link: "https://github.com/abdulsmdpm786-code/Travel-Web-App"
        },
        {
            title: "Weather Web App",
            description: "Real-time weather forecasting application.",
            tech: ["JavaScript", "Weather API", "HTML/CSS"],
            github: "https://github.com/abdulsmdpm786-code/Weather-Web-App",
            link: "https://github.com/abdulsmdpm786-code/Weather-Web-App"
        },
        {
            title: "Product Listing",
            description: "Dynamic product listing page with filtering and sorting.",
            tech: ["React", "State Management"],
            github: "https://github.com/abdulsmdpm786-code/Product-Listing",
            link: "https://github.com/abdulsmdpm786-code/Product-Listing"
        },
        {
            title: "To-Do App",
            description: "Efficient task management application.",
            tech: ["React", "LocalStorage"],
            github: "https://github.com/abdulsmdpm786-code/To-Do-App",
            link: "https://github.com/abdulsmdpm786-code/To-Do-App"
        }
    ];

    // Dynamic Imports for Posters and Photography
    const [posters, setPosters] = useState([]);
    const [photos, setPhotos] = useState([]);

    useEffect(() => {
        const loadImages = async () => {
            // Load Posters
            const posterModules = import.meta.glob('../assets/posters/*.{png,jpg,jpeg,svg}', { eager: true });
            const loadedPosters = Object.values(posterModules).map(module => module.default);
            setPosters(loadedPosters);

            // Load Photos
            const photoModules = import.meta.glob('../assets/photography/*.{png,jpg,jpeg,svg}', { eager: true });
            const loadedPhotos = Object.values(photoModules).map(module => module.default);
            setPhotos(loadedPhotos);
        };

        loadImages();
    }, []);

    return (
        <section id="projects" className="projects-section">
            {/* Coding Projects Section */}
            <div className="section-container">
                <div className="section-header">
                    <h2 className="section-title">Coding Projects</h2>
                    <div className="section-line"></div>
                </div>

                <div className="projects-grid">
                    {codingProjects.map((project, index) => (
                        <div className="project-card" key={index}>
                            <div className="project-top">
                                <Folder size={40} className="folder-icon" />
                                <div className="project-links">
                                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                                        <Github size={20} />
                                    </a>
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
            </div>

            {/* Creative Works (Posters) Section */}
            <div className="section-container">
                <div className="section-header">
                    <h2 className="section-title">Creative Posters</h2>
                    <div className="section-line"></div>
                </div>
                <div className="gallery-grid">
                    {posters.map((src, index) => (
                        <div className="gallery-item" key={index}>
                            <img src={src} alt={`Poster ${index + 1}`} loading="lazy" />
                            <div className="gallery-overlay">
                                <ImageIcon size={30} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Photography Section */}
            <div className="section-container">
                <div className="section-header">
                    <h2 className="section-title">Photography</h2>
                    <div className="section-line"></div>
                </div>
                <div className="gallery-grid">
                    {photos.map((src, index) => (
                        <div className="gallery-item" key={index}>
                            <img src={src} alt={`Photography ${index + 1}`} loading="lazy" />
                            <div className="gallery-overlay">
                                <Camera size={30} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
};

export default Projects;
