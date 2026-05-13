import React from 'react'
import { useNavigate } from 'react-router-dom'
import './CTA.css'

const CTA = () => {
    const navigate = useNavigate()

    return (
        <section className="cta-section">
            <div className="container">
                <div className="cta-container">
                    <h2>Ready to transform your farming?</h2>
                    <p>Join 12.5 lakh farmers already growing smarter with Krishi Mitra</p>
                    <button className="btn-cta" onClick={() => navigate("/register")}>
                        Create Your Free Account →
                    </button>
                </div>
            </div>
        </section>
    )
}

export default CTA