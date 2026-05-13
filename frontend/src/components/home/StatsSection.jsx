import React from 'react'
import './StatsSection.css'

const StatsSection = () => {
    const stats = [
        { icon: 'fa-users', number: '12.5L+', label: 'Happy Farmers' },
        { icon: 'fa-store', number: '5.2K+', label: 'Verified Buyers' },
        { icon: 'fa-rupee-sign', number: '₹892Cr', label: 'Trade Value' },
        { icon: 'fa-tractor', number: '1.5K+', label: 'Equipment Available' },
    ]

    return (
        <section className="stats-section">
            <div className="container">

                {/* Section Header */}
                <div className="section-header">
                    <h2>Farm At A Glance</h2>
                    <p>
                        Empowering farmers with technology, market access,
                        and smart agricultural solutions
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <div key={index} className="stat-card">

                            <div className="stat-icon">
                                <i className={`fas ${stat.icon}`}></i>
                            </div>

                            <div className="stat-number">
                                {stat.number}
                            </div>

                            <div className="stat-label">
                                {stat.label}
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default StatsSection