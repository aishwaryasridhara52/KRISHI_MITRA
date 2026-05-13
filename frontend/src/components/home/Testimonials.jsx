import React from 'react'
import './Testimonials.css'

const testimonials = [
    { text: "Krishi Mitra's crop monitoring saved my wheat crop from pest attack. Got alert 5 days early and took action. Saved ₹50,000 worth of crop!", rating: 5, author: "Gurpreet Singh", location: "Wheat Farmer, Punjab" },
    { text: "Sold my tomatoes directly to a buyer from Delhi through the marketplace. Got 30% more than mandi price. This platform is a game changer!", rating: 5, author: "Lakshmi Devi", location: "Vegetable Farmer, Karnataka" },
    { text: "Got PM-KISAN subsidy through the scheme checker. Didn't even know I was eligible. Applied online and got money in 15 days!", rating: 5, author: "Ramesh Patel", location: "Cotton Farmer, Gujarat" },
]

const Testimonials = () => {
    return (
        <section id="testimonials" className="testimonials">
            <div className="container">
                <div className="section-header">
                    <h2>Success stories from farmers</h2>
                    <p>Real people, real results with Krishi Mitra</p>
                </div>
                <div className="testimonials-grid">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="testimonial-card">
                            <div className="testimonial-rating">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <i key={i} className="fas fa-star"></i>
                                ))}
                            </div>
                            <p className="testimonial-text">"{testimonial.text}"</p>
                            <div className="testimonial-author">
                                <div className="author-avatar"><i className="fas fa-user"></i></div>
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
    )
}

export default Testimonials