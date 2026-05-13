import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PrivateHeader from '../components/common/PrivateHeader'
import PrivateFooter from '../components/common/PrivateFooter'  // Changed from Footer
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import './Services.css'

const Services = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)

    useEffect(() => {
        const userData = JSON.parse(localStorage.getItem('user') || sessionStorage.getItem('user'))
        setUser(userData)

        setTimeout(() => {
            const toastEvent = new CustomEvent('showToast', {
                detail: { message: 'Welcome to Services!' }
            })
            window.dispatchEvent(toastEvent)
        }, 500)
    }, [])

    const services = [
        {
            id: 1,
            icon: 'fa-satellite',
            title: 'Smart Crop Monitoring',
            description: 'Satellite-based crop health assessment, pest prediction, and irrigation scheduling.',
            features: ['NDVI vegetation maps', 'Pest & disease alerts', 'Irrigation optimization', 'Growth stage tracking'],
            link: '/crop'
        },
        {
            id: 2,
            icon: 'fa-truck',
            title: 'Supply Chain Support',
            description: 'End-to-end logistics, cold chain management, and route optimization.',
            features: ['Fleet management', 'Cold chain monitoring', 'Route optimization', 'Quality assurance'],
            link: '/supply-chain'
        },
        {
            id: 3,
            icon: 'fa-leaf',
            title: 'Sustainable Farming',
            description: 'Organic certification, carbon credits, and water conservation practices.',
            features: ['Organic certification', 'Water conservation', 'Carbon credits', 'Regenerative practices'],
            link: '/sustainable-farming'
        },
        {
            id: 4,
            icon: 'fa-store',
            title: 'Marketplace Services',
            description: 'Direct farmer-to-buyer platform with transparent price discovery.',
            features: ['Verified listings', 'Price discovery', 'Digital payments', 'Bulk trading'],
            link: '/marketplace'
        },
        {
            id: 5,
            icon: 'fa-coins',
            title: 'Financial & Insurance',
            description: 'Agricultural loans, crop insurance, and credit facilities.',
            features: ['Instant credit', 'Weather insurance', 'Subsidy linkage', 'Loan calculator'],
            link: '/financial-support'
        },
        {
            id: 6,
            icon: 'fa-tractor',
            title: 'Equipment Services',
            description: 'Farm equipment rental, precision tools, and maintenance services.',
            features: ['Equipment rental', 'Drone services', 'Precision tools', 'Maintenance'],
            link: '/equipments'
        },
        {
            id: 7,
            icon: 'fa-cloud-sun',
            title: 'Weather Intelligence',
            description: 'Hyperlocal weather forecasts and climate risk assessment.',
            features: ['7-day forecasts', 'Rainfall prediction', 'Extreme weather alerts', 'Farming recommendations'],
            link: '/weather'
        },
        {
            id: 8,
            icon: 'fa-gamepad',
            title: 'Farmer Games & Quizzes',
            description: 'Learn while playing! Test your farming knowledge with fun quizzes and memory games.',
            features: ['Memory Match Game', 'Weekly Leaderboard', 'Earn points & rewards', 'Learn farming facts'],
            link: '/farmer-games'
        },
        {
            id: 9,
            icon: 'fa-users',
            title: 'Community Forum',
            description: 'Connect with farmers, share knowledge, and get expert advice.',
            features: ['Discussion forums', 'Expert Q&A', 'Success stories', 'Knowledge sharing'],
            link: '/communityforum'
        }
    ]

    const processSteps = [
        { number: 1, title: 'Create Account', description: 'Sign up for free and complete your farmer profile' },
        { number: 2, title: 'Choose Service', description: 'Select from our range of agricultural solutions' },
        { number: 3, title: 'Get Insights', description: 'Receive personalized recommendations and data' },
        { number: 4, title: 'Take Action', description: 'Implement insights and watch your farm grow' }
    ]

    const testimonials = [
        {
            text: "Krishi Mitra's crop monitoring saved my wheat crop from pest attack. Got alert 5 days early and saved ₹50,000 worth of crop!",
            author: 'Gurpreet Singh',
            location: 'Wheat Farmer, Punjab'
        },
        {
            text: "Sold my tomatoes directly to a buyer from Delhi through the marketplace. Got 30% more than mandi price. Game changer!",
            author: 'Lakshmi Devi',
            location: 'Vegetable Farmer, Karnataka'
        },
        {
            text: "Got PM-KISAN subsidy through the scheme checker. Didn't even know I was eligible. Applied online and got money in 15 days!",
            author: 'Ramesh Patel',
            location: 'Cotton Farmer, Gujarat'
        }
    ]

    return (
        <>
            <PrivateHeader />
            <main className="services-page">
                {/* Page Header - Restructured for professional alignment */}
                <section className="page-header">
                    <div className="container page-header-container">
                        <div className="header-text-side">
                            <h1><i className="fas fa-cogs"></i> Our Services</h1>
                            <p className="sub-headline">Comprehensive agricultural solutions for modern farming</p>
                        </div>
                        <div className="header-stats">
                            <div className="header-stat">
                                <div className="number">12.5L+</div>
                                <div className="label">Farmers</div>
                            </div>
                            <div className="header-stat">
                                <div className="number">5.2K+</div>
                                <div className="label">Buyers</div>
                            </div>
                            <div className="header-stat">
                                <div className="number">45+</div>
                                <div className="label">Schemes</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Intro Section - Standardized Classes */}
                <section className="intro-section">
                    <div className="container">
                        <div className="intro-content">
                            <h2 className="main-eco-title">Complete Agricultural Ecosystem</h2>
                            <p className="main-eco-desc">We provide end-to-end digital solutions that empower farmers, connect buyers, and streamline agricultural operations. Our integrated platform combines cutting-edge technology with practical farming knowledge to help you grow smarter.</p>
                        </div>
                    </div>
                </section>

                {/* Services Grid */}
                <section className="services-section">
                    <div className="container">
                        <div className="services-grid">
                            {services.map(service => (
                                <div key={service.id} className="service-card">
                                    <div className="service-icon">
                                        <i className={`fas ${service.icon}`}></i>
                                    </div>
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                    <ul className="service-features">
                                        {service.features.map((feature, idx) => (
                                            <li key={idx}>
                                                <i className="fas fa-check"></i> {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link to={service.link} className="service-link">
                                        Explore <i className="fas fa-arrow-right"></i>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Stats Section - Clean Mid-page Stats */}
                <section className="stats-section">
                    <div className="container">
                        <div className="stats-grid">
                            <div className="stat-item">
                                <div className="number">12.5L+</div>
                                <div className="label">Registered Farmers</div>
                            </div>
                            <div className="stat-item">
                                <div className="number">5.2K+</div>
                                <div className="label">Verified Buyers</div>
                            </div>
                            <div className="stat-item">
                                <div className="number">₹892Cr</div>
                                <div className="label">Total Transactions</div>
                            </div>
                            <div className="stat-item">
                                <div className="number">98%</div>
                                <div className="label">Satisfaction Rate</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How It Works */}
                <section className="process-section">
                    <div className="container">
                        <div className="section-header">
                            <h2>How It Works</h2>
                            <p>Simple steps to access all our services</p>
                        </div>
                        <div className="process-grid">
                            {processSteps.map(step => (
                                <div key={step.number} className="process-step">
                                    <div className="step-number">{step.number}</div>
                                    <h4>{step.title}</h4>
                                    <p>{step.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Testimonials */}
                <section className="testimonials-section">
                    <div className="container">
                        <div className="section-header">
                            <h2>What Farmers Say</h2>
                            <p>Real stories from our community</p>
                        </div>
                        <div className="testimonials-grid">
                            {testimonials.map((testimonial, index) => (
                                <div key={index} className="testimonial-card">
                                    <div className="testimonial-quote">
                                        <i className="fas fa-quote-left"></i>
                                    </div>
                                    <p className="testimonial-text">"{testimonial.text}"</p>
                                    <div className="testimonial-author">
                                        <div className="author-avatar">
                                            <i className="fas fa-user"></i>
                                        </div>
                                        <div className="author-info">
                                            <h4>{testimonial.author}</h4>
                                            <p>{testimonial.location}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="cta-section">
                    <div className="container">
                        <div className="cta-content">
                            <h2>Ready to Transform Your Farming?</h2>
                            <p>Join 12.5 lakh farmers already using our services</p>
                            <button className="cta-btn" onClick={() => navigate('/register')}>
                                Get Started Today <i className="fas fa-arrow-right"></i>
                            </button>
                        </div>
                    </div>
                </section>
            </main>
            <PrivateFooter />  {/* Changed from Footer to PrivateFooter */}
            <ScrollToTop />
            <Toast />
        </>
    )
}

export default Services