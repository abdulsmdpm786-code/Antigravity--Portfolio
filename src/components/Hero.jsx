import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { Github, Linkedin, Instagram, Mail } from 'lucide-react';
import heroImage from '../assets/4179347a-94ff-42cb-a722-491d4847d524.png'; // Updated to user image
import '../styles/Hero.css';

const Hero = () => {
    return (
        <section id="hero" className="hero-section">
            <div className="hero-container">
                <div className="hero-content">
                    <p className="hero-subtitle">Hi, my name is</p>
                    <h1 className="hero-title">Abdul Samad.</h1>
                    <h2 className="hero-role">Full Stack Developer.</h2>
                    <div className="hero-description">
                        I'm a passionate tech enthusiast and self-taught developer specializing in building exceptional digital experiences.
                        <br />
                        I'm passionate in{' '}
                        <TypeAnimation
                            sequence={[
                                'Photography',
                                2000,
                                'Graphic Designing',
                                2000,
                                'Video Editing',
                                2000,
                                'Teaching',
                                2000
                            ]}
                            wrapper="span"
                            speed={50}
                            className="text-gradient"
                            repeat={Infinity}
                            style={{ fontWeight: 'bold', display: 'inline-block' }}
                        />
                    </div>

                    <div className="hero-buttons">
                        <a href="#projects" className="btn btn-primary">Check out my work</a>
                        <a href="#contact" className="btn btn-secondary">Contact Me</a>
                    </div>

                    <div className="hero-socials">
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer"><Github size={24} /></a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><Linkedin size={24} /></a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><Instagram size={24} /></a>
                        <a href="mailto:abdulsamad@example.com"><Mail size={24} /></a>
                    </div>
                </div>

                <div className="hero-image-container">
                    <img src={heroImage} alt="Abdul Samad" className="hero-img" onError={(e) => { e.target.style.display = 'none' }} />
                </div>
            </div>
        </section>
    );
};

export default Hero;
