import React from 'react';
import { Code, Server, PenTool, Mic, Database, Layout, Smartphone, Video } from 'lucide-react';
import '../styles/Skills.css';

const Skills = () => {
    const skillCategories = [
        {
            title: "Frontend Development",
            icon: <Layout size={40} className="skill-icon" />,
            skills: ["React.js", "JavaScript (ES6+)", "HTML5 & CSS3", "Tailwind CSS", "Redux", "Material UI"]
        },
        {
            title: "Backend Development",
            icon: <Server size={40} className="skill-icon" />,
            skills: ["Node.js", "Express.js", "MongoDB", "RESTful APIs", "Firebase", "Authentication"]
        },
        {
            title: "Creative Tools",
            icon: <PenTool size={40} className="skill-icon" />,
            skills: ["Adobe Photoshop", "Adobe Premiere Pro", "Figma", "Graphic Design", "Video Editing"]
        },
        {
            title: "Other Skills",
            icon: <Mic size={40} className="skill-icon" />,
            skills: ["Public Speaking", "Mentoring", "Git & GitHub", "Technical Writing", "Problem Solving"]
        }
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="skills-header">
                <h2 className="section-title">Skills & Expertise</h2>
                <div className="section-line"></div>
            </div>

            <div className="skills-grid">
                {skillCategories.map((category, index) => (
                    <div className="skill-card" key={index}>
                        <div className="skill-header">
                            {category.icon}
                            <h3>{category.title}</h3>
                        </div>
                        <ul className="skill-list">
                            {category.skills.map((skill, idx) => (
                                <li key={idx} className="skill-item">{skill}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
