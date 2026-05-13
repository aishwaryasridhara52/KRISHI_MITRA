import React from 'react'
import PublicHeader from './PublicHeader'
import Footer from './Footer'
import './PagePlaceholder.css'

const PagePlaceholder = ({ title, description }) => {
    return (
        <>
            <PublicHeader />
            <main style={{ minHeight: "60vh", padding: "60px 0" }}>
                <div className="container" style={{ textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
                    <span className="coming-soon-badge" style={{ background: "#d4e6d4", color: "#2f5e3a", padding: "8px 20px", borderRadius: "40px", display: "inline-block", marginBottom: "20px" }}>
                        🌱 Coming Soon
                    </span>
                    <h1 style={{ marginTop: "20px", fontSize: "2rem", color: "#1f3b2c" }}>{title}</h1>
                    <div style={{ width: "60px", height: "2px", background: "#e5a636", margin: "20px auto" }}></div>
                    <p style={{ fontSize: "1.05rem", color: "#7a5a3a" }}>{description}</p>
                </div>
            </main>
            <Footer />
        </>
    )
}

export default PagePlaceholder