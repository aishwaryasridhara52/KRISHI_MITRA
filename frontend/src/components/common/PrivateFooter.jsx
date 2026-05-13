import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/images/krishi mitra.png'
import './PrivateFooter.css'

const PrivateFooter = () => {
    return (
        <footer className="private-footer">

            <div className="private-footer-container">

                {/* Logo Area */}
                <div className="private-footer-logo-area">

                    <div className="private-footer-logo">

                        <img
                            src={logo}
                            alt="Krishi Mitra Logo"
                        />

                        <span>Krishi Mitra</span>

                    </div>

                    <p className="private-footer-about">
                        Empowering Indian farmers with technology,
                        data, and direct market access.
                        A Digital India initiative.
                    </p>

                    <div className="private-social-icons">

                        <a href="#" aria-label="Instagram">
                            <i className="fab fa-instagram"></i>
                        </a>

                        <a href="#" aria-label="Facebook">
                            <i className="fab fa-facebook-f"></i>
                        </a>

                        <a href="#" aria-label="Twitter">
                            <i className="fab fa-x-twitter"></i>
                        </a>

                        <a href="#" aria-label="LinkedIn">
                            <i className="fab fa-linkedin-in"></i>
                        </a>

                    </div>

                </div>

                {/* Quick Links */}
                <div className="private-footer-links">

                    <h4>Quick Links</h4>

                    <ul>

                        <li>
                            <Link to="/main#farm-at-a-glance">
                                Farm at a Glance
                            </Link>
                        </li>

                        <li>
                            <Link to="/main#featured-services">
                                Featured Services
                            </Link>
                        </li>

                        <li>
                            <Link to="/main#quick-actions">
                                Quick Actions
                            </Link>
                        </li>

                    </ul>

                </div>

                {/* Help & Support */}
                <div className="private-footer-links">

                    <h4>Help & Support</h4>

                    <ul>

                        <li>
                            <Link to="/faq">
                                FAQ
                            </Link>
                        </li>

                        <li>
                            <Link to="/communityforum">
                                Community
                            </Link>
                        </li>

                        <li>
                            <Link to="/blog">
                                Blog
                            </Link>
                        </li>

                    </ul>

                </div>

                {/* Legal */}
                <div className="private-footer-links">

                    <h4>Legal</h4>

                    <ul>

                        <li>
                            <Link to="/terms">
                                Terms of Service
                            </Link>
                        </li>

                        <li>
                            <Link to="/privacy">
                                Privacy Policy
                            </Link>
                        </li>
                    </ul>

                </div>

            </div>

            {/* Copyright */}
            <div className="private-copyright">

                <p>
                    © {new Date().getFullYear()} Krishi Mitra.
                    All rights reserved.
                </p>

            </div>

        </footer>
    )
}

export default PrivateFooter