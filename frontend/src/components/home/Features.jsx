import React from 'react'
import './Features.css'

const features = [
    { icon: "fa-satellite", title: "Smart Crop Monitoring", description: "Satellite-based crop health assessment, pest prediction, and irrigation scheduling.", features: ["NDVI vegetation maps", "Pest & disease alerts", "Irrigation optimization"] },
    { icon: "fa-truck", title: "Supply Chain Support", description: "End-to-end logistics, cold chain management, and route optimization.", features: ["Fleet management", "Cold chain monitoring", "Route optimization"] },
    { icon: "fa-leaf", title: "Sustainable Farming", description: "Organic certification, carbon credits, and water conservation practices.", features: ["Organic certification", "Water conservation", "Carbon credits"] },
    { icon: "fa-store", title: "Marketplace", description: "Direct farmer-to-buyer platform with transparent price discovery.", features: ["Verified listings", "Price discovery", "Digital payments"] },
    { icon: "fa-coins", title: "Financial Services", description: "Agricultural loans, crop insurance, and credit facilities.", features: ["Instant credit", "Weather insurance", "Subsidy linkage"] },
    { icon: "fa-gamepad", title: "Farmer Games", description: "Learn while playing! Test your farming knowledge with fun quizzes and games.", features: ["Knowledge quizzes", "Memory match games", "Crop identification"] },
]

const Features = () => {
    return (
        <section id="features" className="features">
            <div className="container">
                <div className="section-header">
                    <h2>Why farmers love Krishi Mitra</h2>
                    <p>Powerful tools that make farming smarter, easier, and more profitable</p>
                </div>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-icon">
                                <i className={`fas ${feature.icon}`}></i>
                            </div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                            <ul className="feature-list">
                                {feature.features.map((item, i) => (
                                    <li key={i}><i className="fas fa-check-circle"></i> {item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Features