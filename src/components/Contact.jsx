import React from 'react';
import { Send } from 'lucide-react';
import contactImage from '../assets/freepik__expand__395031.jpg'; // Updated to user image
import '../styles/Contact.css';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thanks for your message! This is a demo form.");
    };

    return (
        <section id="contact" className="contact-section">
            <h2 className="section-title contact-title">Get In Touch</h2>
            <div className="contact-container">
                <div className="contact-image-wrapper">
                    <img src={contactImage} alt="Contact Me" className="contact-img" onError={(e) => { e.target.style.display = 'none' }} />
                </div>

                <div className="contact-form-wrapper">
                    <p className="contact-text">
                        Have a project in mind or just want to say hi? Fill out the form below.
                    </p>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <input type="text" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <input type="email" placeholder="Your Email" required />
                        </div>
                        <div className="form-group">
                            <textarea placeholder="Your Message" rows="5" required></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary submit-btn">
                            Send Message <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
