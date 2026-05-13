import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PrivateHeader from '../components/common/PrivateHeader'
import PrivateFooter from '../components/common/PrivateFooter'  // Changed from Footer
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import './FinancialSupport.css'

const FinancialSupport = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [loanAmount, setLoanAmount] = useState(500000)
    const [interestRate, setInterestRate] = useState(8.5)
    const [loanTerm, setLoanTerm] = useState(5)
    const [emi, setEmi] = useState(0)
    const [totalInterest, setTotalInterest] = useState(0)
    const [totalAmount, setTotalAmount] = useState(0)
    const [openFaqIndex, setOpenFaqIndex] = useState(null)  // NEW: Track open FAQ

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
            showToast('Welcome to Financial Services!')
        }, 1000)

        // Calculate initial EMI
        calculateLoan()
    }, [navigate])

    const showToast = (message) => {
        const toastEvent = new CustomEvent('showToast', {
            detail: { message }
        })
        window.dispatchEvent(toastEvent)
    }

    const calculateLoan = () => {
        if (loanAmount > 0 && interestRate > 0) {
            const monthlyRate = interestRate / 12 / 100
            const months = loanTerm * 12

            const emiValue = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1)
            const totalAmountValue = emiValue * months
            const totalInterestValue = totalAmountValue - loanAmount

            setEmi(Math.round(emiValue))
            setTotalInterest(Math.round(totalInterestValue))
            setTotalAmount(Math.round(totalAmountValue))
        }
    }

    const handleLoanAmountChange = (e) => {
        setLoanAmount(parseFloat(e.target.value) || 0)
        setTimeout(calculateLoan, 10)
    }

    const handleInterestRateChange = (e) => {
        setInterestRate(parseFloat(e.target.value) || 0)
        setTimeout(calculateLoan, 10)
    }

    const handleLoanTermChange = (e) => {
        setLoanTerm(parseFloat(e.target.value) || 5)
        setTimeout(calculateLoan, 10)
    }

    const applyLoan = () => {
        showToast('Redirecting to loan application form...')
        setTimeout(() => {
            navigate('/loan-application')
        }, 1500)
    }

    const applyService = (service) => {
        showToast(`Applying for ${service}...`)
    }

    const checkSchemes = () => {
        const state = document.getElementById('schemeState')?.value
        const land = document.getElementById('schemeLand')?.value

        if (!state || !land) {
            showToast('Please enter both state and land holding')
            return
        }

        showToast('Redirecting to schemes page...')
        setTimeout(() => {
            navigate('/scheme')
        }, 1500)
    }

    // NEW: Toggle FAQ function
    const toggleFaq = (index) => {
        if (openFaqIndex === index) {
            setOpenFaqIndex(null)  // Close if already open
        } else {
            setOpenFaqIndex(index)  // Open clicked FAQ
        }
    }

    const services = [
        {
            icon: 'fa-rupee-sign',
            title: 'Agricultural Loans',
            description: 'Flexible loan options for equipment, crop production, and farm expansion',
            features: ['Up to ₹50 lakhs', 'Interest from 8.5%', 'Flexible tenure (3-10 yrs)', 'Quick approval in 48 hrs'],
            link: '#',
            action: 'Agricultural Loan'
        },
        {
            icon: 'fa-umbrella',
            title: 'Crop Insurance',
            description: 'Comprehensive coverage against natural calamities, pests, and diseases',
            features: ['2% premium for food crops', '5% for horticulture', 'Weather-based coverage', 'Quick claim settlement'],
            link: '#',
            action: 'Crop Insurance'
        },
        {
            icon: 'fa-credit-card',
            title: 'Kisan Credit Card',
            description: 'Short-term credit for seeds, fertilizers, and farming expenses',
            features: ['Up to ₹3 lakhs', '4% interest subsidy', 'No collateral required', 'Flexible withdrawals'],
            link: '#',
            action: 'Kisan Credit Card'
        },
        {
            icon: 'fa-tractor',
            title: 'Equipment Financing',
            description: 'Specialized loans for tractors, harvesters, and farm machinery',
            features: ['Up to 90% financing', '7-10 year tenure', 'Subsidy on interest', 'Quick disbursal'],
            link: '#',
            action: 'Equipment Financing'
        },
        {
            icon: 'fa-warehouse',
            title: 'Warehouse Loan',
            description: 'Loans against stored produce at competitive interest rates',
            features: ['Up to 75% of produce value', '6-12 month tenure', 'No prepayment penalty', 'Insurance included'],
            link: '#',
            action: 'Warehouse Loan'
        },
        {
            icon: 'fa-chart-line',
            title: 'Investment Plans',
            description: 'Smart investment options for farm growth and retirement',
            features: ['Farm technology investments', 'Retirement planning', 'Tax benefits', 'Expert advisory'],
            link: '#',
            action: 'Investment Plans'
        }
    ]

    const rates = [
        { icon: 'fa-seedling', title: 'Crop Loan', value: '7.5%', label: 'up to ₹3L' },
        { icon: 'fa-tractor', title: 'Equipment Loan', value: '8.5%', label: 'up to ₹50L' },
        { icon: 'fa-warehouse', title: 'Warehouse Loan', value: '9.0%', label: 'against produce' },
        { icon: 'fa-credit-card', title: 'KCC', value: '4.0%', label: 'with subsidy' }
    ]

    const processSteps = [
        { number: 1, title: 'Check Eligibility', description: 'Use our calculator and scheme finder to check what you qualify for' },
        { number: 2, title: 'Upload Documents', description: 'Submit land records, Aadhaar, and bank details securely' },
        { number: 3, title: 'Quick Verification', description: 'Our team verifies your documents within 24-48 hours' },
        { number: 4, title: 'Get Funds', description: 'Loan amount disbursed directly to your bank account' }
    ]

    const impactStats = [
        { number: '₹892Cr', label: 'Total Disbursed', desc: 'Across 18 states' },
        { number: '4.2L+', label: 'Farmers Benefited', desc: 'Small & marginal farmers' },
        { number: '98%', label: 'Approval Rate', desc: 'For eligible farmers' },
        { number: '48hrs', label: 'Avg Disbursal', desc: 'Quick processing' }
    ]



    const userName = user?.name || user?.email?.split('@')[0] || 'Farmer'

    return (
        <>
            <PrivateHeader />
            <main className="financial-page">
                {/* Page Header */}
                <section className="page-header">
                    <div className="container">
                        <div className="page-header-container">
                            <div>
                                <h1><i className="fas fa-coins"></i> Financial Services</h1>
                                <p>Loans, insurance, and financial support for farmers</p>
                            </div>
                            <div className="header-stats">
                                <div className="header-stat">
                                    <div className="number">₹892Cr</div>
                                    <div className="label">Disbursed</div>
                                </div>
                                <div className="header-stat">
                                    <div className="number">4.2L+</div>
                                    <div className="label">Farmers</div>
                                </div>
                                <div className="header-stat">
                                    <div className="number">8.5%</div>
                                    <div className="label">Avg Interest</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Loan Calculator Section */}
                <section className="calculator-section">
                    <div className="container">
                        <div className="calculator-container">
                            <div className="calculator-title">
                                <h2>Agricultural Loan Calculator</h2>
                                <p>Calculate your monthly EMI and check eligibility instantly</p>
                            </div>

                            <div className="calculator-grid">
                                <div className="calculator-form">
                                    <div className="form-group">
                                        <label>Loan Amount (₹)</label>
                                        <div className="input-wrapper">
                                            <i className="fas fa-rupee-sign input-icon"></i>
                                            <input
                                                type="number"
                                                id="loanAmount"
                                                placeholder="e.g., 500000"
                                                value={loanAmount}
                                                onChange={handleLoanAmountChange}
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label>Interest Rate (%)</label>
                                        <div className="input-wrapper">
                                            <i className="fas fa-percent input-icon"></i>
                                            <input
                                                type="number"
                                                id="interestRate"
                                                placeholder="e.g., 8.5"
                                                value={interestRate}
                                                onChange={handleInterestRateChange}
                                                step="0.1"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label>Loan Term (Years)</label>
                                        <div className="input-wrapper">
                                            <i className="fas fa-calendar input-icon"></i>
                                            <select id="loanTerm" value={loanTerm} onChange={handleLoanTermChange}>
                                                <option value="3">3 Years</option>
                                                <option value="5">5 Years</option>
                                                <option value="7">7 Years</option>
                                                <option value="10">10 Years</option>
                                            </select>
                                        </div>
                                    </div>

                                    <button className="btn-calculate" onClick={calculateLoan}>
                                        <i className="fas fa-calculator"></i> Calculate EMI
                                    </button>
                                </div>

                                <div className="calculator-result" id="calculatorResult">
                                    <div className="result-header">Your Monthly EMI</div>
                                    <div className="result-emi">₹{emi.toLocaleString('en-IN')} <span>/month</span></div>

                                    <div className="result-details">
                                        <div className="detail-item">
                                            <div className="detail-label">Total Interest</div>
                                            <div className="detail-value" id="totalInterest">₹{totalInterest.toLocaleString('en-IN')}</div>
                                        </div>
                                        <div className="detail-item">
                                            <div className="detail-label">Total Amount</div>
                                            <div className="detail-value" id="totalAmount">₹{totalAmount.toLocaleString('en-IN')}</div>
                                        </div>
                                    </div>

                                    <button className="apply-btn" onClick={applyLoan}>
                                        <i className="fas fa-file-signature"></i> Apply for Loan
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Financial Services Grid */}
                <section className="services-section">
                    <div className="container">
                        <div className="section-header">
                            <h2>Our Financial Services</h2>
                            <p>Tailored solutions for every farming need</p>
                        </div>

                        <div className="services-grid">
                            {services.map((service, index) => (
                                <div key={index} className="service-card">
                                    <div className="service-icon">
                                        <i className={`fas ${service.icon}`}></i>
                                    </div>
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                    <ul className="service-features">
                                        {service.features.map((feature, i) => (
                                            <li key={i}>
                                                <i className="fas fa-check"></i> {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <a
                                        href={service.link}
                                        className="service-link"
                                        onClick={(e) => {
                                            e.preventDefault()
                                            applyService(service.action)
                                        }}
                                    >
                                        Apply Now <i className="fas fa-arrow-right"></i>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Interest Rates Section */}
                <section className="rates-section">
                    <div className="container">
                        <div className="section-header">
                            <h2>Current Interest Rates</h2>
                            <p>Competitive rates for all agricultural loans</p>
                        </div>

                        <div className="rates-grid">
                            {rates.map((rate, index) => (
                                <div key={index} className="rate-card">
                                    <div className="rate-icon">
                                        <i className={`fas ${rate.icon}`}></i>
                                    </div>
                                    <h4>{rate.title}</h4>
                                    <div className="rate-value">{rate.value}</div>
                                    <div className="rate-label">{rate.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Scheme Finder */}
                <section className="scheme-section">
                    <div className="container">
                        <div className="scheme-container">
                            <div className="scheme-content">
                                <h2>Find Government Schemes</h2>
                                <p>Discover schemes you're eligible for based on your farm details</p>

                                <div className="scheme-form">
                                    <input
                                        type="text"
                                        className="scheme-input"
                                        placeholder="Enter your state"
                                        id="schemeState"
                                    />
                                    <input
                                        type="text"
                                        className="scheme-input"
                                        placeholder="Land holding (acres)"
                                        id="schemeLand"
                                    />
                                    <button className="scheme-btn" onClick={checkSchemes}>
                                        <i className="fas fa-search"></i> Check Eligibility
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How It Works */}
                <section className="process-section">
                    <div className="container">
                        <div className="section-header">
                            <h2>How It Works</h2>
                            <p>Simple steps to get financial support</p>
                        </div>

                        <div className="process-grid">
                            {processSteps.map((step) => (
                                <div key={step.number} className="process-step">
                                    <div className="step-number">{step.number}</div>
                                    <h4>{step.title}</h4>
                                    <p>{step.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Impact Stats */}
                <section className="impact-section">
                    <div className="container">
                        <div className="impact-grid">
                            {impactStats.map((stat, index) => (
                                <div key={index} className="impact-item">
                                    <div className="impact-number">{stat.number}</div>
                                    <div className="impact-label">{stat.label}</div>
                                    <div className="impact-desc">{stat.desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>


                {/* CTA Section */}
                <section className="cta-section">
                    <div className="container">
                        <div className="cta-content">
                            <h2>Ready to Grow Your Farm?</h2>
                            <p>Join 4.2 lakh farmers who have already benefited from our financial services</p>
                            <button className="cta-btn" onClick={() => navigate('/register')}>
                                Get Started Today <i className="fas fa-arrow-right"></i>
                            </button>
                        </div>
                    </div>
                </section>
            </main>
            <PrivateFooter />  {/* Changed from Footer */}
            <ScrollToTop />
            <Toast />
        </>
    )
}

export default FinancialSupport