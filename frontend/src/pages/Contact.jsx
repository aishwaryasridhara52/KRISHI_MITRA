import React, { useState } from 'react'
import PrivateHeader from '../components/common/PrivateHeader'  // Changed from PublicHeader
import PrivateFooter from '../components/common/PrivateFooter'  // Changed from Footer
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import './Contact.css'

const Contact = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    })
    const [isLoading, setIsLoading] = useState(false)

    const handleChange = (e) => {
        const { id, value } = e.target
        setFormData(prev => ({
            ...prev,
            [id]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setIsLoading(true)

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false)

            const toastEvent = new CustomEvent('showToast', {
                detail: { message: `Thank you ${formData.firstName}! Your message has been sent. We'll respond within 24 hours.` }
            })
            window.dispatchEvent(toastEvent)

            // Reset form
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                subject: '',
                message: ''
            })
        }, 1500)
    }

    const contactInfo = [
        {
            icon: 'fas fa-envelope',
            title: 'Email Us',
            details: 'support@krishimitra.com',
            description: 'For general inquiries and support',
            action: 'mailto:support@krishimitra.com'
        },
        {
            icon: 'fas fa-phone-alt',
            title: 'Call Us',
            details: '+91 98765 43210',
            description: 'Mon-Fri, 9:00 AM - 6:00 PM',
            action: 'tel:+919876543210'
        },
        {
            icon: 'fab fa-whatsapp',
            title: 'WhatsApp',
            details: 'Chat with us',
            description: 'Quick support on WhatsApp',
            action: 'https://wa.me/919876543210'
        },
        {
            icon: 'fas fa-map-marker-alt',
            title: 'Visit Us',
            details: 'Bengaluru, Karnataka',
            description: 'India',
            action: '#'
        }
    ]

    return (
        <>
            <PrivateHeader />  {/* Changed from PublicHeader */}
            <main className="contact-page">
                {/* Hero Section */}
                <section className="contact-hero">
                    <div className="container">
                        <h1>Contact Us</h1>
                        <p>Get in touch with our team for support, queries, or feedback</p>
                    </div>
                </section>

                {/* Contact Info Cards */}
                <section className="contact-info-section">
                    <div className="container">
                        <div className="contact-cards">
                            {contactInfo.map((item, index) => (
                                <a
                                    key={index}
                                    href={item.action}
                                    className="contact-card"
                                    target={item.icon === 'fab fa-whatsapp' ? '_blank' : '_self'}
                                    rel="noopener noreferrer"
                                >
                                    <div className="contact-card-icon">
                                        <i className={item.icon}></i>
                                    </div>
                                    <h3>{item.title}</h3>
                                    <p className="contact-details">{item.details}</p>
                                    <p className="contact-desc">{item.description}</p>
                                    <span className="contact-link">Get in touch →</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contact Form & Map */}
                <section className="contact-form-section">
                    <div className="container">
                        <div className="form-map-container">
                            {/* Contact Form */}
                            <div className="contact-form-wrapper">
                                <h2>Send us a Message</h2>
                                <p className="form-subtitle">We'll get back to you within 24 hours</p>

                                <form onSubmit={handleSubmit}>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>First Name</label>
                                            <input
                                                type="text"
                                                id="firstName"
                                                placeholder="Enter your first name"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Last Name</label>
                                            <input
                                                type="text"
                                                id="lastName"
                                                placeholder="Enter your last name"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label>Email Address</label>
                                        <input
                                            type="email"
                                            id="email"
                                            placeholder="Enter your email address"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Phone Number</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            placeholder="Enter your phone number"
                                            value={formData.phone}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Subject</label>
                                        <select id="subject" value={formData.subject} onChange={handleChange} required>
                                            <option value="">Select a subject</option>
                                            <option value="support">Technical Support</option>
                                            <option value="schemes">Scheme Related Query</option>
                                            <option value="marketplace">Marketplace Support</option>
                                            <option value="feedback">Feedback & Suggestions</option>
                                            <option value="partnership">Partnership Inquiry</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label>Message</label>
                                        <textarea
                                            id="message"
                                            placeholder="Type your message here..."
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                        ></textarea>
                                    </div>

                                    <button type="submit" className={`submit-btn ${isLoading ? 'loading' : ''}`} disabled={isLoading}>
                                        {isLoading ? 'Sending...' : 'Send Message'}
                                    </button>
                                </form>
                            </div>

                            {/* Map */}
                            <div className="map-wrapper">
                                <div className="map-container">
                                    <img
                                        src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2070&auto=format&fit=crop"
                                        alt="Krishi Mitra Location"
                                    />
                                    <div className="map-overlay">
                                        <div className="map-marker">
                                            <i className="fas fa-map-marker-alt"></i>
                                        </div>
                                    </div>
                                </div>

                                {/* NEW: Additional Info Below Map - Fills Empty Space */}
                                <div className="map-additional-info">
                                    <div className="map-address">
                                        <p><i className="fas fa-map-pin"></i> Krishi Mitra Headquarters, 123 Agriculture Avenue, Electronic City, Bengaluru, Karnataka 560100, India</p>
                                    </div>

                                    {/* Office Hours */}
                                    <div className="office-hours">
                                        <h4><i className="fas fa-clock"></i> Office Hours</h4>
                                        <div className="hours-row">
                                            <span className="hours-day">Monday - Friday</span>
                                            <span className="hours-time">9:00 AM - 6:00 PM</span>
                                        </div>
                                        <div className="hours-row">
                                            <span className="hours-day">Saturday</span>
                                            <span className="hours-time">10:00 AM - 4:00 PM</span>
                                        </div>
                                        <div className="hours-row">
                                            <span className="hours-day">Sunday</span>
                                            <span className="hours-time">Closed</span>
                                        </div>
                                    </div>

                                    {/* Quick Social Connect */}
                                    <div className="quick-social">
                                        <h4><i className="fas fa-share-alt"></i> Connect With Us</h4>
                                        <div className="social-icons-row">
                                            <a href="#" className="social-icon-link"><i className="fab fa-facebook-f"></i></a>
                                            <a href="#" className="social-icon-link"><i className="fab fa-twitter"></i></a>
                                            <a href="#" className="social-icon-link"><i className="fab fa-instagram"></i></a>
                                            <a href="#" className="social-icon-link"><i className="fab fa-linkedin-in"></i></a>
                                            <a href="#" className="social-icon-link"><i className="fab fa-youtube"></i></a>
                                        </div>
                                    </div>

                                    {/* Emergency Contact */}
                                    <div className="emergency-contact">
                                        <p><i className="fas fa-phone-alt"></i> 24/7 Emergency Support</p>
                                        <a href="tel:+919876543210">+91 98765 43210 (Toll Free)</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <PrivateFooter />  {/* Changed from Footer */}
            <ScrollToTop />
            <Toast />
        </>
    )
}

export default Contact