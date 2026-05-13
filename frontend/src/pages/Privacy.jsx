import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'  // Add this import - it's missing!
import PublicHeader from '../components/common/PublicHeader'
import Footer from '../components/common/Footer'
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import './Privacy.css'

const Privacy = () => {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <>
            <PublicHeader />
            <main className="privacy-page">
                {/* Hero Section */}
                <section className="privacy-hero">
                    <div className="container">
                        <h1>Privacy Policy</h1>
                        <p>Your privacy matters to us. Learn how we protect your information.</p>
                        <div className="last-updated">
                            <i className="fas fa-calendar-alt"></i>
                            <span>Last Updated: January 1, 2025</span>
                        </div>
                    </div>
                </section>

                {/* Quick Navigation */}
                <section className="privacy-nav">
                    <div className="container">
                        <div className="nav-links">
                            <a href="#information">Information We Collect</a>
                            <a href="#usage">How We Use Information</a>
                            <a href="#sharing">Information Sharing</a>
                            <a href="#security">Data Security</a>
                            <a href="#rights">Your Rights</a>
                            <a href="#contact">Contact Us</a>
                        </div>
                    </div>
                </section>

                {/* Privacy Content */}
                <section className="privacy-content">
                    <div className="container">
                        {/* Information We Collect */}
                        <div id="information" className="privacy-section">
                            <h2><i className="fas fa-database"></i> Information We Collect</h2>
                            <p>At Krishi Mitra, we collect information to provide better services to our farmers and users. The types of information we collect include:</p>

                            <h3>1. Personal Information</h3>
                            <ul>
                                <li><strong>Account Information:</strong> Name, email address, phone number, and password when you create an account.</li>
                                <li><strong>Farm Details:</strong> Land size, crops grown, location, and farming practices you share with us.</li>
                                <li><strong>Profile Information:</strong> Profile picture, preferences, and communication settings.</li>
                                <li><strong>Transaction Data:</strong> Purchase history, marketplace listings, and payment information.</li>
                            </ul>

                            <h3>2. Usage Information</h3>
                            <ul>
                                <li><strong>Device Information:</strong> IP address, browser type, operating system, and device identifiers.</li>
                                <li><strong>Activity Data:</strong> Pages visited, time spent, features used, and actions taken on our platform.</li>
                                <li><strong>Location Data:</strong> Approximate location based on IP address or precise location if you grant permission.</li>
                                <li><strong>Communication Data:</strong> Messages, inquiries, and support tickets you submit.</li>
                            </ul>

                            <div className="info-box">
                                <i className="fas fa-shield-alt"></i>
                                <p>We never sell your personal information to third parties. Your trust is our priority.</p>
                            </div>
                        </div>

                        {/* How We Use Information */}
                        <div id="usage" className="privacy-section">
                            <h2><i className="fas fa-chart-line"></i> How We Use Your Information</h2>
                            <p>Krishi Mitra uses the collected information to provide, maintain, and improve our services:</p>

                            <ul>
                                <li><strong>Provide Services:</strong> Enable crop monitoring, weather alerts, marketplace transactions, and scheme eligibility checks.</li>
                                <li><strong>Personalize Experience:</strong> Customize content, recommendations, and farming insights based on your profile.</li>
                                <li><strong>Communicate:</strong> Send important updates, weather alerts, scheme notifications, and respond to inquiries.</li>
                                <li><strong>Improve Platform:</strong> Analyze usage patterns to enhance features, fix bugs, and optimize performance.</li>
                                <li><strong>Ensure Security:</strong> Detect and prevent fraud, unauthorized access, and maintain platform security.</li>
                                <li><strong>Legal Compliance:</strong> Comply with applicable laws, regulations, and legal processes.</li>
                            </ul>
                        </div>

                        {/* Information Sharing */}
                        <div id="sharing" className="privacy-section">
                            <h2><i className="fas fa-share-alt"></i> Information Sharing</h2>
                            <p>We do not sell your personal information. We may share information in the following circumstances:</p>

                            <h3>1. Service Providers</h3>
                            <p>We engage trusted third-party partners to help deliver our services, such as cloud hosting, payment processing, and analytics. These partners are contractually obligated to protect your information.</p>

                            <h3>2. Marketplace Transactions</h3>
                            <p>When you buy or sell on our marketplace, relevant information (name, location, contact details) is shared with transaction parties to facilitate the trade.</p>

                            <h3>3. Legal Requirements</h3>
                            <p>We may disclose information if required by law, court order, or government regulation to protect rights, property, or safety.</p>

                            <h3>4. Business Transfers</h3>
                            <p>In the event of a merger, acquisition, or asset sale, user information may be transferred. We will notify you of any such change.</p>

                            <div className="warning-box">
                                <i className="fas fa-exclamation-triangle"></i>
                                <p>We never sell your personal data to third parties for marketing purposes.</p>
                            </div>
                        </div>

                        {/* Data Security */}
                        <div id="security" className="privacy-section">
                            <h2><i className="fas fa-lock"></i> Data Security</h2>
                            <p>We implement robust security measures to protect your information:</p>

                            <div className="security-grid">
                                <div className="security-card">
                                    <i className="fas fa-shield-virus"></i>
                                    <h4>Encryption</h4>
                                    <p>All data transmitted between your device and our servers is encrypted using industry-standard SSL/TLS protocols.</p>
                                </div>
                                <div className="security-card">
                                    <i className="fas fa-server"></i>
                                    <h4>Secure Storage</h4>
                                    <p>Your personal information is stored on secure servers with restricted access and regular security audits.</p>
                                </div>
                                <div className="security-card">
                                    <i className="fas fa-user-shield"></i>
                                    <h4>Access Controls</h4>
                                    <p>Only authorized personnel with legitimate business needs can access user data, and they undergo strict confidentiality agreements.</p>
                                </div>
                                <div className="security-card">
                                    <i className="fas fa-clock"></i>
                                    <h4>Regular Audits</h4>
                                    <p>We conduct regular security assessments and vulnerability scans to identify and address potential risks.</p>
                                </div>
                            </div>

                            <p className="security-note">While we strive to protect your information, no method of transmission over the internet is 100% secure. We encourage you to use strong passwords and keep your account credentials confidential.</p>
                        </div>

                        {/* Your Rights */}
                        <div id="rights" className="privacy-section">
                            <h2><i className="fas fa-gavel"></i> Your Rights</h2>
                            <p>As a Krishi Mitra user, you have the following rights regarding your personal information:</p>

                            <div className="rights-grid">
                                <div className="right-card">
                                    <i className="fas fa-eye"></i>
                                    <h4>Access</h4>
                                    <p>Request a copy of your personal data we hold.</p>
                                </div>
                                <div className="right-card">
                                    <i className="fas fa-edit"></i>
                                    <h4>Rectification</h4>
                                    <p>Correct inaccurate or incomplete information.</p>
                                </div>
                                <div className="right-card">
                                    <i className="fas fa-trash-alt"></i>
                                    <h4>Deletion</h4>
                                    <p>Request deletion of your personal data.</p>
                                </div>
                                <div className="right-card">
                                    <i className="fas fa-download"></i>
                                    <h4>Portability</h4>
                                    <p>Receive your data in a machine-readable format.</p>
                                </div>
                                <div className="right-card">
                                    <i className="fas fa-ban"></i>
                                    <h4>Objection</h4>
                                    <p>Object to certain data processing activities.</p>
                                </div>
                                <div className="right-card">
                                    <i className="fas fa-bell-slash"></i>
                                    <h4>Marketing Opt-out</h4>
                                    <p>Unsubscribe from promotional communications.</p>
                                </div>
                            </div>

                            <p>To exercise any of these rights, please contact us using the information below. We will respond to your request within 30 days.</p>
                        </div>

                        {/* Cookies */}
                        <div className="privacy-section">
                            <h2><i className="fas fa-cookie-bite"></i> Cookies & Tracking Technologies</h2>
                            <p>Krishi Mitra uses cookies and similar technologies to enhance your experience:</p>

                            <ul>
                                <li><strong>Essential Cookies:</strong> Required for basic platform functionality (login, navigation, forms).</li>
                                <li><strong>Performance Cookies:</strong> Help us understand how users interact with our platform to improve features.</li>
                                <li><strong>Functional Cookies:</strong> Remember your preferences and settings for a personalized experience.</li>
                                <li><strong>Analytics Cookies:</strong> Help us analyze usage patterns and optimize our services.</li>
                            </ul>

                            <p>You can manage cookie preferences through your browser settings. However, disabling certain cookies may affect platform functionality.</p>
                        </div>

                        {/* Children's Privacy */}
                        <div className="privacy-section">
                            <h2><i className="fas fa-child"></i> Children's Privacy</h2>
                            <p>Krishi Mitra is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you believe a child has provided us with personal information, please contact us, and we will take steps to delete such information.</p>
                        </div>

                        {/* Changes to Policy */}
                        <div className="privacy-section">
                            <h2><i className="fas fa-history"></i> Changes to This Privacy Policy</h2>
                            <p>We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any material changes by:</p>
                            <ul>
                                <li>Posting the updated policy on this page with a new "Last Updated" date.</li>
                                <li>Sending an email notification to registered users.</li>
                                <li>Displaying a prominent notice on our platform.</li>
                            </ul>
                            <p>We encourage you to review this policy periodically to stay informed about how we protect your information.</p>
                        </div>

                        {/* Contact Us */}
                        <div id="contact" className="privacy-section contact-section">
                            <h2><i className="fas fa-envelope"></i> Contact Us</h2>
                            <p>If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:</p>

                            <div className="contact-details">
                                <div className="contact-item">
                                    <i className="fas fa-envelope"></i>
                                    <div>
                                        <h4>Email</h4>
                                        <a href="mailto:privacy@krishimitra.com">privacy@krishimitra.com</a>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <i className="fas fa-phone-alt"></i>
                                    <div>
                                        <h4>Phone</h4>
                                        <a href="tel:+919876543210">+91 98765 43210</a>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <i className="fas fa-map-marker-alt"></i>
                                    <div>
                                        <h4>Address</h4>
                                        <p>Krishi Mitra Headquarters<br />123 Agriculture Avenue, Electronic City<br />Bengaluru, Karnataka 560100<br />India</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="privacy-cta">
                    <div className="container">
                        <div className="cta-content">
                            <h2>Have Questions About Your Privacy?</h2>
                            <p>Our team is here to help with any privacy concerns or data requests.</p>
                            <div className="cta-buttons">
                                <Link to="/contact" className="btn-primary">Contact Us</Link>
                                <Link to="/" className="btn-outline">Return Home</Link>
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

export default Privacy