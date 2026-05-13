import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PrivateHeader from '../components/common/PrivateHeader'
import Footer from '../components/common/PrivateFooter'
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import './Terms.css'

const Terms = () => {
    const navigate = useNavigate()
    const [activeSection, setActiveSection] = useState('acceptance')

    useEffect(() => {
        // Show welcome toast
        setTimeout(() => {
            const toastEvent = new CustomEvent('showToast', {
                detail: { message: 'Terms and Conditions' }
            })
            window.dispatchEvent(toastEvent)
        }, 500)

        // Update active section on scroll
        const handleScroll = () => {
            const sections = document.querySelectorAll('.terms-section')
            const scrollPosition = window.scrollY + 150

            sections.forEach(section => {
                const sectionTop = section.offsetTop
                const sectionBottom = sectionTop + section.offsetHeight

                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    setActiveSection(section.id)
                }
            })
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToSection = (e, sectionId) => {
        e.preventDefault()
        const section = document.getElementById(sectionId)
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <>
            <PrivateHeader />
            <main className="terms-page">
                {/* Page Header */}
                <section className="page-header">
                    <div className="container">
                        <h1><i className="fas fa-file-contract"></i> Terms & Conditions</h1>
                        <p>Please read these terms carefully before using Krishi Mitra</p>
                        <div className="last-updated">
                            <i className="fas fa-calendar-alt"></i>
                            <span>Last Updated: March 2025</span>
                        </div>
                    </div>
                </section>

                {/* Quick Navigation */}
                <section className="quick-nav-section">
                    <div className="container">
                        <div className="quick-nav">
                            <a
                                href="#acceptance"
                                className={`nav-chip ${activeSection === 'acceptance' ? 'active' : ''}`}
                                onClick={(e) => scrollToSection(e, 'acceptance')}
                            >
                                Acceptance
                            </a>
                            <a
                                href="#services"
                                className={`nav-chip ${activeSection === 'services' ? 'active' : ''}`}
                                onClick={(e) => scrollToSection(e, 'services')}
                            >
                                Services
                            </a>
                            <a
                                href="#accounts"
                                className={`nav-chip ${activeSection === 'accounts' ? 'active' : ''}`}
                                onClick={(e) => scrollToSection(e, 'accounts')}
                            >
                                Accounts
                            </a>
                            <a
                                href="#privacy"
                                className={`nav-chip ${activeSection === 'privacy' ? 'active' : ''}`}
                                onClick={(e) => scrollToSection(e, 'privacy')}
                            >
                                Privacy
                            </a>
                            <a
                                href="#transactions"
                                className={`nav-chip ${activeSection === 'transactions' ? 'active' : ''}`}
                                onClick={(e) => scrollToSection(e, 'transactions')}
                            >
                                Transactions
                            </a>
                            <a
                                href="#contact"
                                className={`nav-chip ${activeSection === 'contact' ? 'active' : ''}`}
                                onClick={(e) => scrollToSection(e, 'contact')}
                            >
                                Contact
                            </a>
                        </div>
                    </div>
                </section>

                {/* Terms Content */}
                <section className="terms-content-section">
                    <div className="container">
                        <div className="terms-container">
                            {/* Section 1: Acceptance */}
                            <div id="acceptance" className="terms-section">
                                <h2><span className="section-number">1.</span> Acceptance of Terms</h2>
                                <p>By accessing or using Krishi Mitra, you agree to be bound by these Terms. If you do not agree, please do not use our services. We may update these terms from time to time, and continued use constitutes acceptance of updates.</p>
                            </div>

                            {/* Section 2: Services */}
                            <div id="services" className="terms-section">
                                <h2><span className="section-number">2.</span> Our Services</h2>
                                <p>Krishi Mitra provides a platform for farmers including crop monitoring, marketplace, scheme information, weather updates, and community features. Services may be modified or discontinued at any time.</p>
                            </div>

                            {/* Section 3: Accounts */}
                            <div id="accounts" className="terms-section">
                                <h2><span className="section-number">3.</span> User Accounts</h2>
                                <p>You must provide accurate information when creating an account. You are responsible for maintaining account security and all activities under your account. Notify us immediately of unauthorized use.</p>
                            </div>

                            {/* Section 4: Privacy */}
                            <div id="privacy" className="terms-section">
                                <h2><span className="section-number">4.</span> Privacy</h2>
                                <p>We collect and use your information as described in our Privacy Policy. By using our services, you consent to such collection and use.</p>
                            </div>

                            {/* Section 5: Transactions */}
                            <div id="transactions" className="terms-section">
                                <h2><span className="section-number">5.</span> Marketplace Transactions</h2>
                                <p>Krishi Mitra facilitates connections between buyers and sellers but is not a party to transactions. All transactions are between users. We do not guarantee quality, safety, or legality of items listed.</p>
                            </div>

                            {/* Section 6: Intellectual Property */}
                            <div className="terms-section">
                                <h2><span className="section-number">6.</span> Intellectual Property</h2>
                                <p>All content on Krishi Mitra is owned by us or our licensors. You may not copy, modify, or distribute our content without permission.</p>
                            </div>

                            {/* Section 7: Disclaimer */}
                            <div className="terms-section disclaimer">
                                <h2><span className="section-number">7.</span> Disclaimer</h2>
                                <p>Services are provided "AS IS" without warranties. We do not guarantee specific outcomes, yields, or profits. Use information and tools at your own risk.</p>
                            </div>

                            {/* Section 8: Limitation of Liability */}
                            <div className="terms-section">
                                <h2><span className="section-number">8.</span> Limitation of Liability</h2>
                                <p>Krishi Mitra shall not be liable for any indirect, incidental, or consequential damages arising from your use of our services.</p>
                            </div>

                            {/* Section 9: Termination */}
                            <div className="terms-section">
                                <h2><span className="section-number">9.</span> Termination</h2>
                                <p>We may suspend or terminate your account for violations of these terms. You may terminate your account at any time by contacting us.</p>
                            </div>

                            {/* Section 10: Contact */}
                            <div id="contact" className="terms-section">
                                <h2><span className="section-number">10.</span> Contact Us</h2>
                                <p>For questions about these Terms, please contact us:</p>
                                <div className="contact-links">
                                    <a href="mailto:support@krishimitra.com">
                                        <i className="fas fa-envelope"></i> support@krishimitra.com
                                    </a>
                                    <a href="tel:+919876543210">
                                        <i className="fas fa-phone"></i> +91 98765 43210
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Agreement Footer */}
                        <div className="agreement-footer">
                            <p>By using Krishi Mitra, you agree to these Terms and Conditions.</p>
                            <div className="footer-buttons">
                                <Link to="/register" className="btn-primary">
                                    <i className="fas fa-user-plus"></i> Create Account
                                </Link>
                                <Link to="/" className="btn-outline">
                                    <i className="fas fa-home"></i> Back to Home
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <ScrollToTop />
            <Toast />
        </>
    )
}

export default Terms