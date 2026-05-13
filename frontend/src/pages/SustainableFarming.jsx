import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PrivateHeader from '../components/common/PrivateHeader'
import Footer from '../components/common/PrivateFooter'
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import './SustainableFarming.css'
import organicFarm from "../assets/images/organic-farm.jpg";

const SustainableFarming = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)

    useEffect(() => {
        // Check if user is logged in
        const userData = JSON.parse(localStorage.getItem('user') || sessionStorage.getItem('user'))
        if (!userData) {
            navigate('/login')
            return
        }
        setUser(userData)

        // Show welcome toast
        setTimeout(() => {
            showToast('Welcome to Sustainable Farming!')
        }, 1000)
    }, [navigate])

    const showToast = (message) => {
        const toastEvent = new CustomEvent('showToast', {
            detail: { message }
        })
        window.dispatchEvent(toastEvent)
    }

    const principles = [
        { icon: 'fa-seedling', title: 'Soil Health', desc: 'Nurturing living soil through organic matter, minimal tillage, and crop diversity' },
        { icon: 'fa-tint', title: 'Water Conservation', desc: 'Efficient irrigation, rainwater harvesting, and watershed protection' },
        { icon: 'fa-tree', title: 'Biodiversity', desc: 'Protecting beneficial insects, native plants, and ecosystem balance' },
        { icon: 'fa-solar-panel', title: 'Renewable Energy', desc: 'Solar, wind, and biogas integration for farm energy needs' }
    ]

    const practices = [
        {
            icon: 'fa-redo-alt',
            title: 'Crop Rotation',
            desc: 'Alternating crops to improve soil health and break pest cycles',
            features: ['Prevents soil depletion', 'Reduces pest buildup', 'Improves soil structure']
        },
        {
            icon: 'fa-plant-wilt',
            title: 'Cover Cropping',
            desc: 'Growing crops to protect and enrich soil between main crops',
            features: ['Prevents erosion', 'Adds organic matter', 'Suppresses weeds']
        },
        {
            icon: 'fa-bug',
            title: 'Integrated Pest Management',
            desc: 'Natural pest control using beneficial insects and biological methods',
            features: ['Reduces chemical use', 'Protects beneficial insects', 'Long-term prevention']
        },
        {
            icon: 'fa-tree',
            title: 'Agroforestry',
            desc: 'Integrating trees and shrubs with crops and livestock',
            features: ['Carbon sequestration', 'Wind breaks', 'Additional income']
        },
        {
            icon: 'fa-tractor',
            title: 'Conservation Tillage',
            desc: 'Minimal soil disturbance to protect soil structure',
            features: ['Reduces erosion', 'Saves fuel', 'Builds organic matter']
        },
        {
            icon: 'fa-recycle',
            title: 'Composting',
            desc: 'Turning farm waste into valuable soil amendment',
            features: ['Reduces waste', 'Natural fertilizer', 'Improves soil health']
        }
    ]

    const certificationSteps = [
        { number: 1, title: 'Conversion Period', desc: '3 years of organic practices before certification' },
        { number: 2, title: 'Documentation', desc: 'Maintain records of all inputs and practices' },
        { number: 3, title: 'Inspection', desc: 'Annual inspection by certifying agency' },
        { number: 4, title: 'Certification', desc: 'Receive organic certificate and NPOP logo' }
    ]

    const waterStats = [
        { icon: 'fa-tint', title: 'Drip Irrigation', value: '40%', label: 'Water Savings' },
        { icon: 'fa-cloud-rain', title: 'Rainwater Harvesting', value: '50K L', label: 'Annual Collection' },
        { icon: 'fa-droplet', title: 'Soil Moisture Sensors', value: '30%', label: 'Reduced Usage' },
        { icon: 'fa-seedling', title: 'Mulching', value: '25%', label: 'Evaporation Reduction' }
    ]

    const carbonStats = [
        { value: '₹2,500', label: 'Per Credit' },
        { value: '5-10', label: 'Credits/Acre' },
        { value: '12K+', label: 'Participating Farms' }
    ]

    const compostingSections = [
        {
            icon: 'fa-leaf',
            title: 'Green Materials (Nitrogen)',
            items: ['Fresh grass clippings', 'Vegetable scraps', 'Coffee grounds', 'Manure (cow, horse)', 'Green leaves']
        },
        {
            icon: 'fa-tree',
            title: 'Brown Materials (Carbon)',
            items: ['Dry leaves', 'Straw and hay', 'Wood chips', 'Paper and cardboard', 'Corn stalks']
        }
    ]

    const tips = [
        { icon: 'fa-tint', title: 'Water Early', desc: 'Water your crops early morning to reduce evaporation and prevent fungal diseases.' },
        { icon: 'fa-trash-alt', title: 'Reuse Farm Waste', desc: 'Turn crop residues into compost or mulch instead of burning.' },
        { icon: 'fa-bug', title: 'Invite Beneficial Insects', desc: 'Plant marigolds and sunflowers to attract pollinators and pest predators.' }
    ]

    const resources = [
        { icon: 'fa-certificate', title: 'Certification Guide', desc: 'Step-by-step process' },
        { icon: 'fa-tint', title: 'Water Calculator', desc: 'Estimate your needs' },
        { icon: 'fa-cloud-sun', title: 'Carbon Calculator', desc: 'Estimate credits' },
        { icon: 'fa-recycle', title: 'Compost Guide', desc: 'PDF download' }
    ]

    const handleResourceClick = (resource) => {
        showToast(`Opening ${resource}`)
    }

    const userName = user?.name || user?.email?.split('@')[0] || 'Farmer'

    return (
        <>
            <PrivateHeader />
            <main className="sustainable-page">
                {/* Page Header */}
                <section className="page-header">
                    <div className="container">
                        <div className="page-header-container">
                            <div>
                                <h1><i className="fas fa-leaf"></i> Sustainable Farming</h1>
                                <p>Eco-friendly practices for a greener future</p>
                            </div>
                            <div className="header-stats">
                                <div className="header-stat">
                                    <div className="number">45K+</div>
                                    <div className="label">Organic Farmers</div>
                                </div>
                                <div className="header-stat">
                                    <div className="number">2.5L</div>
                                    <div className="label">Acres Certified</div>
                                </div>
                                <div className="header-stat">
                                    <div className="number">30%</div>
                                    <div className="label">Water Saved</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Hero Banner */}
                <section className="hero-banner">
                    <div className="container">
                        <div className="hero-content">
                            <h2>Grow Healthy, Grow Green</h2>
                            <p>Sustainable farming practices that protect our soil, water, and environment while producing healthy, nutritious food for generations to come.</p>
                            <div className="hero-stats">
                                <div className="hero-stat">
                                    <div className="number">30%</div>
                                    <div className="label">Less Water</div>
                                </div>
                                <div className="hero-stat">
                                    <div className="number">40%</div>
                                    <div className="label">Lower Carbon</div>
                                </div>
                                <div className="hero-stat">
                                    <div className="number">25%</div>
                                    <div className="label">Higher Profit</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Core Principles */}
                <section className="principles-section">
                    <div className="container">
                        <div className="section-header">
                            <h2>Core Principles</h2>
                            <p>The foundation of sustainable agriculture</p>
                        </div>

                        <div className="principles-grid">
                            {principles.map((principle, index) => (
                                <div key={index} className="principle-card">
                                    <div className="principle-icon">
                                        <i className={`fas ${principle.icon}`}></i>
                                    </div>
                                    <h3>{principle.title}</h3>
                                    <p>{principle.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Sustainable Practices */}
                <section className="practices-section">
                    <div className="container">
                        <div className="section-header">
                            <h2>Sustainable Farming Practices</h2>
                            <p>Methods that work with nature, not against it</p>
                        </div>

                        <div className="practices-grid">
                            {practices.map((practice, index) => (
                                <div key={index} className="practice-card">
                                    <div className="practice-icon">
                                        <i className={`fas ${practice.icon}`}></i>
                                    </div>
                                    <h3>{practice.title}</h3>
                                    <p>{practice.desc}</p>
                                    <ul className="practice-features">
                                        {practice.features.map((feature, i) => (
                                            <li key={i}>
                                                <i className="fas fa-check"></i> {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Organic Certification */}
                <section className="certification-section">
                    <div className="container">
                        <div className="certification-container">
                            <div className="certification-content">
                                <h2>Organic Certification</h2>
                                <p>Get your farm certified organic and access premium markets with higher prices for your produce.</p>

                                <div className="certification-steps">
                                    {certificationSteps.map((step) => (
                                        <div key={step.number} className="step-item">
                                            <div className="step-number">{step.number}</div>
                                            <div className="step-text">
                                                <h4>{step.title}</h4>
                                                <p>{step.desc}</p>

                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="certification-image">
                                <img
                                    src={organicFarm}
                                    alt="Organic Farm"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Water Conservation */}
                <section className="water-section">
                    <div className="container">
                        <div className="section-header">
                            <h2>Water Conservation</h2>
                            <p>Smart water management for sustainable farms</p>
                        </div>

                        <div className="water-grid">
                            {waterStats.map((item, index) => (
                                <div key={index} className="water-card">
                                    <div className="water-icon">
                                        <i className={`fas ${item.icon}`}></i>
                                    </div>
                                    <h4>{item.title}</h4>
                                    <div className="water-save">{item.value}</div>
                                    <div className="water-label">{item.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Carbon Credits */}
                <section className="carbon-section">
                    <div className="container">
                        <div className="carbon-container">
                            <div className="carbon-image">
                                <img
                                    src="https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1974&auto=format&fit=crop"
                                    alt="Carbon Farming"
                                />
                            </div>

                            <div className="carbon-content">
                                <h2>Carbon Credits</h2>
                                <p>Earn additional income by sequestering carbon in your soil through sustainable practices.</p>

                                <div className="carbon-stats">
                                    {carbonStats.map((stat, index) => (
                                        <div key={index} className="carbon-stat">
                                            <div className="value">{stat.value}</div>
                                            <div className="label">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>

                                <p style={{ marginTop: '20px' }}>Sustainable practices like no-till farming, cover cropping, and agroforestry can earn you carbon credits that are bought by companies to offset their emissions.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Composting Guide */}
                <section className="compost-section">
                    <div className="container">
                        <div className="section-header">
                            <h2>Composting Guide</h2>
                            <p>Turn farm waste into black gold for your soil</p>
                        </div>

                        <div className="compost-grid">
                            {compostingSections.map((section, index) => (
                                <div key={index} className="compost-card">
                                    <div className="compost-header">
                                        <i className={`fas ${section.icon}`}></i>
                                        <h3>{section.title}</h3>
                                    </div>
                                    <ul className="compost-list">
                                        {section.items.map((item, i) => (
                                            <li key={i}>
                                                <i className="fas fa-check"></i> {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        <div style={{ marginTop: '30px', textAlign: 'center' }}>
                            <p style={{ color: 'var(--pecan)' }}>
                                <strong>Ideal Ratio:</strong> 1 part Green : 3 parts Brown
                            </p>
                        </div>
                    </div>
                </section>

                {/* Daily Tips */}
                <section className="tips-section">
                    <div className="container">
                        <div className="section-header">
                            <h2>Daily Sustainability Tips</h2>
                            <p>Simple actions that make a big difference</p>
                        </div>

                        <div className="tips-grid">
                            {tips.map((tip, index) => (
                                <div key={index} className="tip-card">
                                    <div className="tip-icon">
                                        <i className={`fas ${tip.icon}`}></i>
                                    </div>
                                    <h4>{tip.title}</h4>
                                    <p>{tip.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Resources */}
                <section className="resources-section">
                    <div className="container">
                        <div className="section-header">
                            <h2>Sustainable Farming Resources</h2>
                            <p>Tools and guides to help you on your journey</p>
                        </div>

                        <div className="resources-grid">
                            {resources.map((resource, index) => (
                                <div
                                    key={index}
                                    className="resource-card"
                                    onClick={() => handleResourceClick(resource.title)}
                                >
                                    <div className="resource-icon">
                                        <i className={`fas ${resource.icon}`}></i>
                                    </div>
                                    <h4>{resource.title}</h4>
                                    <p>{resource.desc}</p>
                                </div>
                            ))}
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

export default SustainableFarming