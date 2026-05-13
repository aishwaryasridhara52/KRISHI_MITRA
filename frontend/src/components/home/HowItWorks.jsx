import React from 'react'
import './HowItWorks.css'

const steps = [
    { number: 1, title: "Create your profile", description: "Sign up for free and tell us about your farm in 2 minutes" },
    { number: 2, title: "Get personalized insights", description: "Receive crop recommendations, weather alerts, and market prices" },
    { number: 3, title: "Connect & trade", description: "Find buyers, rent equipment, and access government schemes" },
    { number: 4, title: "Grow your profits", description: "Make data-driven decisions and watch your yields increase" },
]

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="how-it-works">
            <div className="container">
                <div className="section-header">
                    <h2>How it works</h2>
                    <p>Get started in minutes, see results in days</p>
                </div>
                <div className="steps-grid">
                    {steps.map((step) => (
                        <div key={step.number} className="step-card">
                            <div className="step-number">{step.number}</div>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default HowItWorks