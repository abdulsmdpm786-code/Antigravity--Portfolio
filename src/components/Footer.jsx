import React from 'react';
import { Github, Linkedin, Instagram, Twitter } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-socials">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer"><Github size={20} /></a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><Linkedin size={20} /></a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><Instagram size={20} /></a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><Twitter size={20} /></a>
            </div>
            <div className="footer-copyright">
                <p>Designed & Built by Abdul Samad</p>
                <p>© {new Date().getFullYear()} All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
