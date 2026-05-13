import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './HeroCarousel.css'

const HeroCarousel = () => {
    const [currentSlide, setCurrentSlide] = useState(0)
    const [isHovered, setIsHovered] = useState(false)
    const navigate = useNavigate()

    const slides = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2070&auto=format&fit=crop",
            tag: "🌾 INDIA'S TRUSTED AGRI-PLATFORM",
            title: "Transform your <span>farming</span> with modern intelligence",
            description: "Join 12.5 lakh+ farmers using AI-powered crop monitoring, real-time prices and direct buyer connections to maximize yields and profits.",
            stats: [
                { number: "12.5L+", label: "Farmers" },
                { number: "5.2K+", label: "Buyers" },
                { number: "₹892Cr", label: "Trade Value" },
            ],
            primaryBtn: { text: "Get Started", link: "/register" },
            secondaryBtn: { text: "Learn More", link: "#features" },
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=2070&auto=format&fit=crop",
            tag: "🌾 DIRECT MARKET ACCESS",
            title: "Sell produce at <span>best prices</span>, no middlemen",
            description: "Connect directly with verified buyers from Mumbai, Delhi, Bangalore. Get 30% higher price for your crops and secure payments instantly.",
            stats: [
                { number: "5.2K+", label: "Buyers" },
                { number: "₹450Cr", label: "Sold" },
                { number: "30%", label: "Higher income" },
            ],
            primaryBtn: { text: "Start Selling", link: "/register" },
            secondaryBtn: { text: "Explore Marketplace", link: "/marketplace" },
        },
        {
            id: 3,
            image: "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?q=80&w=2070&auto=format&fit=crop",
            tag: "🌾 SMART WEATHER & PEST ALERTS",
            title: "Protect crops with <span>5-day early warnings</span>",
            description: "Hyperlocal forecasts and pest prediction reduce crop loss by up to 40%. Know before it's too late and safeguard your income.",
            stats: [
                { number: "40%", label: "Loss reduction" },
                { number: "8.2L+", label: "Farmers covered" },
            ],
            primaryBtn: { text: "Get Alerts", link: "/register" },
            secondaryBtn: { text: "How it works", link: "#features" },
        },
        {
            id: 4,
            image: "https://images.pexels.com/photos/19639065/pexels-photo-19639065.jpeg?auto=compress&cs=tinysrgb&w=1600",
            tag: "🌾 EQUIPMENT RENTAL & FINANCE",
            title: "Access <span>modern tools</span> and easy credit",
            description: "Rent tractors, harvesters, and other equipment at affordable rates. Get instant eligibility for government subsidies and loans.",
            stats: [
                { number: "1.5K+", label: "Equipment" },
                { number: "₹120Cr", label: "Loans disbursed" },
                { number: "2.1L+", label: "Farmers served" },
            ],
            primaryBtn: { text: "Rent Equipment", link: "/register" },
            secondaryBtn: { text: "Check Schemes", link: "/scheme" },
        },
    ]

    useEffect(() => {
        if (isHovered) return
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length)
        }, 5000)
        return () => clearInterval(interval)
    }, [isHovered, slides.length])

    const handleButtonClick = (link) => {
        if (link.startsWith("#")) {
            document.querySelector(link)?.scrollIntoView({ behavior: "smooth" })
        } else {
            navigate(link)
        }
    }

    const goToSlide = (index) => {
        setCurrentSlide(index)
    }

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
    }

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    }

    return (
        <section
            className="hero-carousel"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`carousel-slide ${index === currentSlide ? "active" : ""}`}
                    style={{ backgroundImage: `url(${slide.image})` }}
                >
                    <div className="carousel-content">
                        <div className="carousel-text">
                            <span className="carousel-tag">{slide.tag}</span>
                            <h1 dangerouslySetInnerHTML={{ __html: slide.title }} />
                            <p>{slide.description}</p>
                            <div className="carousel-buttons">
                                <button
                                    className="btn-large btn-green"
                                    onClick={() => handleButtonClick(slide.primaryBtn.link)}
                                >
                                    {slide.primaryBtn.text} <i className="fas fa-arrow-right"></i>
                                </button>
                                <button
                                    className="btn-large btn-outline-green"
                                    onClick={() => handleButtonClick(slide.secondaryBtn.link)}
                                >
                                    {slide.secondaryBtn.text}
                                </button>
                            </div>
                            <div className="carousel-stats">
                                {slide.stats.map((stat, idx) => (
                                    <div key={idx} className="stat-item">
                                        <div className="stat-number">{stat.number}</div>
                                        <div className="stat-label">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            <button className="carousel-control prev" onClick={prevSlide} aria-label="Previous slide">
                <i className="fas fa-chevron-left"></i>
            </button>
            <button className="carousel-control next" onClick={nextSlide} aria-label="Next slide">
                <i className="fas fa-chevron-right"></i>
            </button>

            <div className="carousel-dots">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        className={`dot ${index === currentSlide ? "active" : ""}`}
                        onClick={() => goToSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    )
}

export default HeroCarousel