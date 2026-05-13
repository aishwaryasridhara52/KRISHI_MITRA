import React from 'react'
import PublicHeader from '../components/common/PublicHeader'
import Footer from '../components/common/Footer'
import { Link } from 'react-router-dom'
import './About.css'

const About = () => {
    const teamMembers = [
        {
            name: 'Dr. Rajesh Kumar',
            role: 'Founder & Agri-Tech Expert',
            bio: 'Former IARI scientist with 15+ years in agricultural research.',
            icon: 'fa-user-graduate'
        },
        {
            name: 'Priya Sharma',
            role: 'Head of Farmer Relations',
            bio: 'Works directly with 500+ farmer communities across India.',
            icon: 'fa-hand-holding-heart'
        },
        {
            name: 'Amit Patel',
            role: 'Technology Director',
            bio: 'AI/ML specialist building predictive models for crop yield.',
            icon: 'fa-microchip'
        }
    ]

    const milestones = [
        { year: '2020', event: 'Krishi Mitra founded with a mission to empower Indian farmers' },
        { year: '2021', event: 'Launched AI-powered crop monitoring system' },
        { year: '2022', event: 'Reached 5 lakh farmers across 12 states' },
        { year: '2023', event: 'Introduced direct marketplace connecting farmers to buyers' },
        { year: '2024', event: '12.5 lakh+ farmers & ₹892Cr in trade value' }
    ]

    return (
        <>
            <PublicHeader />
            <main className="about-page">
                {/* Hero Section - REDUCED SIZE */}
                <section className="about-hero">
                    <div className="container">
                        <div className="about-hero-content">
                            <h1>About <span className="highlight">Krishi Mitra</span></h1>
                            <p>Empowering Indian farmers with technology, data, and direct market access since 2020</p>
                        </div>
                    </div>
                </section>

                {/* Mission Section - WITH MORE SENTENCES */}
                <section className="mission-section">
                    <div className="container">
                        <div className="mission-grid">
                            <div className="mission-content">
                                <h2>Our Mission</h2>
                                <p>To transform Indian agriculture by providing every farmer with affordable access to AI-powered insights, fair market prices, and government schemes – all in their preferred language. We believe that technology should not be a privilege for large farms but a right for every farmer, regardless of the size of their land or their level of education.</p>
                                <p>Our mission extends beyond just providing information. We aim to create an ecosystem where farmers are empowered to make data-driven decisions, connect directly with buyers to eliminate middlemen, and access financial services that were previously out of reach. By democratizing agricultural technology, we are working towards a future where farming is not just sustainable but also profitable and respected.</p>
                                <div className="mission-stats">
                                    <div className="stat-box">
                                        <span className="stat-number">12.5L+</span>
                                        <span className="stat-label">Farmers Empowered</span>
                                    </div>
                                    <div className="stat-box">
                                        <span className="stat-number">22</span>
                                        <span className="stat-label">States Covered</span>
                                    </div>
                                    <div className="stat-box">
                                        <span className="stat-number">15</span>
                                        <span className="stat-label">Regional Languages</span>
                                    </div>
                                </div>
                            </div>
                            <div className="mission-image">
                                <img src="https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?q=80&w=1974&auto=format&fit=crop" alt="Farmer using technology" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Story Section - WITH MORE SENTENCES */}
                <section className="story-section">
                    <div className="container">
                        <div className="story-grid">
                            <div className="story-image">
                                <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop" />
                            </div>
                            <div className="story-content">
                                <h2>Our Story</h2>
                                <p>Krishi Mitra was born in early 2020 from a simple observation made by our founder during his fieldwork in Punjab. He noticed that while farmers worked harder than anyone, they lacked access to basic information that could significantly impact their yields and profits. A farmer in a remote village had no way of knowing about an impending pest attack, no access to real-time market prices, and no connection to buyers beyond the local mandi.</p>
                                <p>What started as a small pilot in five villages of Punjab has now grown into a movement. Within the first year, we had 50,000 farmers registered. By 2022, that number crossed 5 lakh. Today, we serve over 12.5 lakh farmers across 22 states, in 15 regional languages. We've facilitated over ₹892 crore in direct trade and helped farmers access government schemes worth hundreds of crores. But our journey is just beginning, and we remain committed to reaching every farmer in India.</p>
                                <ul className="story-list">
                                    <li><i className="fas fa-check-circle"></i> Real-time crop health monitoring</li>
                                    <li><i className="fas fa-check-circle"></i> Weather forecasts & pest alerts</li>
                                    <li><i className="fas fa-check-circle"></i> Direct buyer connections</li>
                                    <li><i className="fas fa-check-circle"></i> Government scheme assistance</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="values-section">
                    <div className="container">
                        <h2>Our Values</h2>
                        <div className="values-grid">
                            <div className="value-card">
                                <div className="value-icon">
                                    <i className="fas fa-heart"></i>
                                </div>
                                <h3>Farmer First</h3>
                                <p>Every decision we make prioritizes the well-being and success of farmers.</p>
                            </div>
                            <div className="value-card">
                                <div className="value-icon">
                                    <i className="fas fa-leaf"></i>
                                </div>
                                <h3>Sustainable Growth</h3>
                                <p>Promoting environmentally conscious farming practices for future generations.</p>
                            </div>
                            <div className="value-card">
                                <div className="value-icon">
                                    <i className="fas fa-handshake"></i>
                                </div>
                                <h3>Trust & Transparency</h3>
                                <p>Building honest relationships with farmers, buyers, and partners.</p>
                            </div>
                            <div className="value-card">
                                <div className="value-icon">
                                    <i className="fas fa-bolt"></i>
                                </div>
                                <h3>Innovation</h3>
                                <p>Constantly improving our technology to serve farmers better.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Milestones Timeline */}
                <section className="timeline-section">
                    <div className="container">
                        <h2>Our Journey</h2>
                        <div className="timeline">
                            {milestones.map((item, index) => (
                                <div key={index} className="timeline-item">
                                    <div className="timeline-year">{item.year}</div>
                                    <div className="timeline-content">
                                        <p>{item.event}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Team Section */}
                <section className="team-section">
                    <div className="container">
                        <h2>Meet Our Team</h2>
                        <p className="section-subtitle">Passionate experts working to revolutionize Indian agriculture</p>
                        <div className="team-grid">
                            {teamMembers.map((member, index) => (
                                <div key={index} className="team-card">
                                    <div className="team-icon">
                                        <i className={`fas ${member.icon}`}></i>
                                    </div>
                                    <h3>{member.name}</h3>
                                    <p className="team-role">{member.role}</p>
                                    <p className="team-bio">{member.bio}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Impact Section */}
                <section className="impact-section">
                    <div className="container">
                        <h2>Our Impact</h2>
                        <div className="impact-grid">
                            <div className="impact-card">
                                <i className="fas fa-chart-line"></i>
                                <h3>40%</h3>
                                <p>Average increase in farmer income</p>
                            </div>
                            <div className="impact-card">
                                <i className="fas fa-tractor"></i>
                                <h3>₹892Cr+</h3>
                                <p>Total trade value facilitated</p>
                            </div>
                            <div className="impact-card">
                                <i className="fas fa-tree"></i>
                                <h3>2.5L+</h3>
                                <p>Trees planted through our initiative</p>
                            </div>
                            <div className="impact-card">
                                <i className="fas fa-users"></i>
                                <h3>24/7</h3>
                                <p>Farmer support in 15 languages</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="about-cta">
                    <div className="container">
                        <h2>Join the Krishi Mitra Family</h2>
                        <p>Be part of India's fastest growing farming community</p>
                        <div className="cta-buttons">
                            <Link to="/register" className="btn-primary">Create Free Account</Link>
                            <Link to="/contact" className="btn-outline">Contact Us</Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}

export default About