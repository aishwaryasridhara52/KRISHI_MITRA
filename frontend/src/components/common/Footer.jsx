import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/images/krishimitra-logo.png'
import './Footer.css'

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Logo Area */}
                <div className="footer-logo-area">
                    <div className="footer-logo">
                        <img src={logo} alt="Krishi Mitra Logo" />
                        <span>Krishi Mitra</span>
                    </div>
                    <p className="footer-about">
                        Empowering Indian farmers with technology, data, and direct market access.
                        A Digital India initiative.
                    </p>
                    <div className="social-icons">
                        <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                        <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                        <a href="#" aria-label="Twitter"><i className="fab fa-x-twitter"></i></a>
                        <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="footer-links">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/services">Features</Link></li>
                        <li><a href="#testimonials">Success Stories</a></li>
                    </ul>
                </div>

                {/* Company */}
                <div className="footer-links">
                    <h4>Company</h4>
                    <ul>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>

                {/* Legal */}
                <div className="footer-links">
                    <h4>Legal</h4>
                    <ul>
                        <li><Link to="/terms-and-service">Terms of Service</Link></li>
                        <li><Link to="/privacy">Privacy Policy</Link></li>
                    </ul>
                </div>
            </div>

            <div className="copyright">
                <p>© {new Date().getFullYear()} Krishi Mitra. All rights reserved.</p>
            </div>
        </footer>
    )
}

export default Footer