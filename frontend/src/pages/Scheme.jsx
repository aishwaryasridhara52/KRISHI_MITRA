import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PrivateHeader from '../components/common/PrivateHeader'
import Footer from '../components/common/PrivateFooter'
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import './Scheme.css'

const Scheme = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [formData, setFormData] = useState({
        state: '',
        land: '',
        farmerType: '',
        income: ''
    })
    const [showResults, setShowResults] = useState(false)
    const [eligibleSchemes, setEligibleSchemes] = useState([])
    const [nonEligibleSchemes, setNonEligibleSchemes] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [typeFilter, setTypeFilter] = useState('all')
    const [activeTab, setActiveTab] = useState('all')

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
            showToast('Welcome to Government Schemes!')
        }, 1000)
    }, [navigate])

    const showToast = (message) => {
        const toastEvent = new CustomEvent('showToast', {
            detail: { message }
        })
        window.dispatchEvent(toastEvent)
    }

    // Scheme database
    const schemes = [
        {
            name: "PM-KISAN",
            ministry: "Ministry of Agriculture",
            description: "Income support of ₹6,000 per year to small and marginal farmers.",
            type: "central",
            category: "Income Support",
            eligibility: (land, income, state) => land <= 2 && income < 500000,
            reason: "Requires small or marginal farmer status (land less than 2 acres) and income below ₹5 lakhs",
            link: "https://pmkisan.gov.in",
            badge: "₹6,000/year",
            icon: "fa-rupee-sign",
            deadline: "Open throughout year",
            tags: ["Central Scheme", "Income Support"]
        },
        {
            name: "PMFBY",
            ministry: "Crop Insurance",
            description: "Comprehensive crop insurance with 2% premium for food crops.",
            type: "insurance",
            category: "Insurance",
            eligibility: (land, income, state) => land >= 1,
            reason: "Requires minimum 1 acre of cultivable land",
            link: "https://pmfby.gov.in",
            badge: "2% premium",
            icon: "fa-umbrella",
            deadline: "Season-based",
            tags: ["Insurance", "2% Premium"]
        },
        {
            name: "Kisan Credit Card",
            ministry: "NABARD",
            description: "Short-term credit up to ₹3 lakhs at 4% interest rate.",
            type: "credit",
            category: "Credit",
            eligibility: (land, income, state) => land >= 0.5 && income < 500000,
            reason: "Requires minimum 0.5 acres land and income below ₹5 lakhs",
            link: "https://www.nabard.org",
            badge: "₹3L limit",
            icon: "fa-credit-card",
            deadline: "Open throughout year",
            tags: ["Credit", "4% Interest"]
        },
        {
            name: "PM-KUSUM",
            ministry: "MNRE",
            description: "60% subsidy for solar pump installation.",
            type: "subsidy",
            category: "Solar",
            eligibility: (land, income, state) => land >= 1 && (state === 'karnataka' || state === 'punjab' || state === 'haryana' || state === 'rajasthan' || state === 'maharashtra'),
            reason: "Requires minimum 1 acre land and scheme currently active in selected states only",
            link: "https://pmkusum.mnre.gov.in",
            badge: "60% subsidy",
            icon: "fa-solar-panel",
            deadline: "Mar 31, 2025",
            tags: ["Subsidy", "60% Off"]
        },
        {
            name: "Drip Irrigation",
            ministry: "PMKSY",
            description: "55% subsidy for micro-irrigation systems.",
            type: "subsidy",
            category: "Water",
            eligibility: (land, income, state) => land >= 1 && (state === 'karnataka' || state === 'maharashtra' || state === 'gujarat' || state === 'rajasthan'),
            reason: "Requires minimum 1 acre land and specific state implementation",
            link: "https://pmksy.gov.in",
            badge: "55% subsidy",
            icon: "fa-droplet",
            deadline: "Open throughout year",
            tags: ["Subsidy", "55% Off"]
        },
        {
            name: "Soil Health Card",
            ministry: "DAC&FW",
            description: "Free soil testing and nutrient recommendations.",
            type: "central",
            category: "Soil",
            eligibility: (land, income, state) => land > 0,
            reason: "Available to all farmers with cultivable land",
            link: "https://soilhealth.dac.gov.in",
            badge: "Free testing",
            icon: "fa-flask",
            deadline: "Open throughout year",
            tags: ["Free Testing", "Central"]
        },
        {
            name: "Rythu Bandhu",
            ministry: "Telangana Government",
            description: "Investment support of ₹5,000 per acre per season.",
            type: "state",
            category: "State Scheme",
            eligibility: (land, income, state) => state === 'telangana' && land >= 1,
            reason: "Available only in Telangana for farmers with minimum 1 acre",
            link: "https://rythubandhu.telangana.gov.in",
            badge: "₹5,000/acre",
            icon: "fa-hand-holding-heart",
            deadline: "Seasonal",
            tags: ["State Scheme", "Telangana"]
        },
        {
            name: "Raitha Suraksha",
            ministry: "Karnataka Government",
            description: "Comprehensive crop insurance and support scheme for Karnataka farmers.",
            type: "state",
            category: "State Scheme",
            eligibility: (land, income, state) => state === 'karnataka' && land >= 1,
            reason: "Available only in Karnataka for farmers with minimum 1 acre",
            link: "https://raitamitra.karnataka.gov.in",
            badge: "Insurance cover",
            icon: "fa-shield",
            deadline: "Seasonal",
            tags: ["State Scheme", "Karnataka"]
        },
        {
            name: "Punjab Crop Loan Scheme",
            ministry: "Punjab Government",
            description: "Interest-free crop loans up to ₹1 lakh for small farmers in Punjab.",
            type: "credit",
            category: "State Scheme",
            eligibility: (land, income, state) => state === 'punjab' && land <= 2,
            reason: "Available only in Punjab for small farmers with land less than 2 acres",
            link: "#",
            badge: "0% interest",
            icon: "fa-seedling",
            deadline: "Seasonal",
            tags: ["State Scheme", "Punjab"]
        },
        {
            name: "Maharashtra Farm Mechanization",
            ministry: "Maharashtra Government",
            description: "50% subsidy on farm equipment for small and marginal farmers.",
            type: "subsidy",
            category: "State Scheme",
            eligibility: (land, income, state) => state === 'maharashtra' && land <= 2,
            reason: "Available only in Maharashtra for small farmers",
            link: "#",
            badge: "50% subsidy",
            icon: "fa-tractor",
            deadline: "Dec 31, 2025",
            tags: ["State Scheme", "Maharashtra"]
        },
        {
            name: "Gujarat Horticulture Mission",
            ministry: "Gujarat Government",
            description: "Subsidy for fruit and vegetable cultivation.",
            type: "subsidy",
            category: "State Scheme",
            eligibility: (land, income, state) => state === 'gujarat' && land >= 1,
            reason: "Available only in Gujarat for farmers with minimum 1 acre",
            link: "#",
            badge: "50% subsidy",
            icon: "fa-apple-alt",
            deadline: "Seasonal",
            tags: ["State Scheme", "Gujarat"]
        },
        {
            name: "UP Kisan Sahayata",
            ministry: "UP Government",
            description: "Financial assistance for small farmers in Uttar Pradesh.",
            type: "central",
            category: "State Scheme",
            eligibility: (land, income, state) => state === 'uttar-pradesh' && land <= 1,
            reason: "Available only in UP for marginal farmers",
            link: "#",
            badge: "₹5,000 support",
            icon: "fa-hand-holding-heart",
            deadline: "As per notification",
            tags: ["State Scheme", "UP"]
        }
    ]

    const states = [
        { value: "", label: "Select State" },
        { value: "andhra-pradesh", label: "Andhra Pradesh" },
        { value: "bihar", label: "Bihar" },
        { value: "gujarat", label: "Gujarat" },
        { value: "haryana", label: "Haryana" },
        { value: "karnataka", label: "Karnataka" },
        { value: "madhya-pradesh", label: "Madhya Pradesh" },
        { value: "maharashtra", label: "Maharashtra" },
        { value: "punjab", label: "Punjab" },
        { value: "rajasthan", label: "Rajasthan" },
        { value: "tamil-nadu", label: "Tamil Nadu" },
        { value: "telangana", label: "Telangana" },
        { value: "uttar-pradesh", label: "Uttar Pradesh" },
        { value: "west-bengal", label: "West Bengal" }
    ]

    const farmerTypes = [
        { value: "", label: "Select Type" },
        { value: "marginal", label: "Marginal (less than 1 acre)" },
        { value: "small", label: "Small (1-2 acres)" },
        { value: "medium", label: "Medium (2-5 acres)" },
        { value: "large", label: "Large (5+ acres)" }
    ]

    const handleInputChange = (e) => {
        const { id, value } = e.target
        setFormData(prev => ({
            ...prev,
            [id]: value
        }))
    }

    const checkEligibility = () => {
        const { state, land, farmerType, income } = formData

        if (!state || !land || !farmerType || !income) {
            showToast('Please fill all fields')
            return
        }

        const landNum = parseFloat(land)
        const incomeNum = parseFloat(income)

        const eligible = schemes.filter(scheme => scheme.eligibility(landNum, incomeNum, state))
        const nonEligible = schemes.filter(scheme => !scheme.eligibility(landNum, incomeNum, state))

        setEligibleSchemes(eligible)
        setNonEligibleSchemes(nonEligible)
        setShowResults(true)

        // Scroll to results
        setTimeout(() => {
            document.getElementById('schemesResults')?.scrollIntoView({ behavior: 'smooth' })
        }, 100)
    }

    const filteredSchemes = schemes.filter(scheme => {
        const matchesSearch = searchTerm === '' ||
            scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            scheme.description.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesType = typeFilter === 'all' || scheme.type === typeFilter
        const matchesTab = activeTab === 'all' || scheme.type === activeTab

        return matchesSearch && matchesType && matchesTab
    })

    const handleApplyClick = (link, name) => {
        if (link === '#') {
            showToast(`Contact local agriculture office for ${name}`)
        } else {
            window.open(link, '_blank')
        }
    }

    const userName = user?.name || user?.email?.split('@')[0] || 'Farmer'

    return (
        <>
            <PrivateHeader />
            <main className="scheme-page">
                {/* Page Header */}
                <section className="page-header">
                    <div className="container">
                        <div className="page-header-container">
                            <div>
                                <h1><i className="fas fa-gov"></i> Government Schemes</h1>
                                <p>Financial support and subsidies for farmers</p>
                            </div>
                            <div className="header-stats">
                                <div className="header-stat">
                                    <div className="number">45+</div>
                                    <div className="label">Active Schemes</div>
                                </div>
                                <div className="header-stat">
                                    <div className="number">₹892Cr</div>
                                    <div className="label">Disbursed</div>
                                </div>
                                <div className="header-stat">
                                    <div className="number">12.5L+</div>
                                    <div className="label">Beneficiaries</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Eligibility Checker */}
                <section className="eligibility-section">
                    <div className="container">
                        <div className="eligibility-container">
                            <div className="eligibility-title">
                                <h2>Check Your Eligibility</h2>
                                <p>Find out which government schemes you qualify for</p>
                            </div>

                            <div className="eligibility-form">
                                <div className="form-group">
                                    <label>📍 State</label>
                                    <select id="state" value={formData.state} onChange={handleInputChange}>
                                        {states.map(state => (
                                            <option key={state.value} value={state.value}>{state.label}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>🌱 Land Holding (acres)</label>
                                    <input
                                        type="number"
                                        id="land"
                                        placeholder="e.g., 2.5"
                                        min="0"
                                        step="0.1"
                                        value={formData.land}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>👨‍🌾 Farmer Type</label>
                                    <select id="farmerType" value={formData.farmerType} onChange={handleInputChange}>
                                        {farmerTypes.map(type => (
                                            <option key={type.value} value={type.value}>{type.label}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>💰 Annual Income (₹)</label>
                                    <input
                                        type="number"
                                        id="income"
                                        placeholder="e.g., 50000"
                                        min="0"
                                        value={formData.income}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>

                            <button className="btn-check" onClick={checkEligibility}>
                                <i className="fas fa-search"></i> Check Eligibility
                            </button>

                            {showResults && (
                                <div className="schemes-results" id="schemesResults">
                                    {/* Eligible Schemes */}
                                    <div className="result-section eligible-section">
                                        <h3><i className="fas fa-check-circle"></i> You're Eligible For ({eligibleSchemes.length})</h3>
                                        <div className="schemes-grid">
                                            {eligibleSchemes.length > 0 ? (
                                                eligibleSchemes.map((scheme, index) => (
                                                    <div key={index} className="scheme-card eligible">
                                                        <div className="scheme-icon">
                                                            <i className={`fas ${scheme.icon}`}></i>
                                                        </div>
                                                        <h4>{scheme.name}</h4>
                                                        <div className="scheme-ministry">{scheme.ministry}</div>
                                                        <p className="scheme-description">{scheme.description}</p>
                                                        <div className="scheme-details">
                                                            {scheme.tags.map((tag, i) => (
                                                                <span key={i} className="scheme-tag">{tag}</span>
                                                            ))}
                                                        </div>
                                                        <div className="scheme-deadline">
                                                            <i className="fas fa-calendar-alt"></i> Deadline: {scheme.deadline}
                                                        </div>
                                                        <div className="scheme-footer">
                                                            <span className="scheme-benefit">{scheme.badge}</span>
                                                            <button
                                                                className="apply-btn"
                                                                onClick={() => handleApplyClick(scheme.link, scheme.name)}
                                                            >
                                                                Apply <i className="fas fa-external-link-alt"></i>
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))
                                            ) : (
                                                <div className="no-results">
                                                    <i className="fas fa-search"></i>
                                                    <h3>No eligible schemes found</h3>
                                                    <p>Try adjusting your criteria</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Non-Eligible Schemes */}
                                    <div className="result-section non-eligible-section">
                                        <h3><i className="fas fa-info-circle"></i> You May Not Qualify For ({nonEligibleSchemes.length})</h3>
                                        <div className="schemes-grid">
                                            {nonEligibleSchemes.length > 0 ? (
                                                nonEligibleSchemes.map((scheme, index) => (
                                                    <div key={index} className="scheme-card non-eligible">
                                                        <div className="scheme-icon">
                                                            <i className={`fas ${scheme.icon}`}></i>
                                                        </div>
                                                        <h4>{scheme.name}</h4>
                                                        <div className="scheme-ministry">{scheme.ministry}</div>
                                                        <p className="scheme-description">{scheme.description}</p>
                                                        <div className="scheme-reason">
                                                            <i className="fas fa-info-circle"></i> {scheme.reason}
                                                        </div>
                                                        <div className="scheme-footer">
                                                            <span className="scheme-benefit">{scheme.badge}</span>
                                                            <button
                                                                className="apply-btn"
                                                                onClick={() => handleApplyClick(scheme.link, scheme.name)}
                                                            >
                                                                Learn More
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))
                                            ) : (
                                                <div className="no-results">
                                                    <i className="fas fa-check-circle"></i>
                                                    <h3>Great! You qualify for all schemes</h3>
                                                    <p>You are eligible for all available schemes</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Quick Stats */}
                <section className="all-schemes-section">
                    <div className="container">
                        <div className="quick-stats">
                            <div className="stat-card">
                                <div className="number">₹6,000</div>
                                <div className="label">PM-KISAN Yearly</div>
                            </div>
                            <div className="stat-card">
                                <div className="number">2%</div>
                                <div className="label">PMFBY Premium</div>
                            </div>
                            <div className="stat-card">
                                <div className="number">4%</div>
                                <div className="label">KCC Interest</div>
                            </div>
                            <div className="stat-card">
                                <div className="number">60%</div>
                                <div className="label">PM-KUSUM Subsidy</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* All Schemes */}
                <section className="all-schemes-section">
                    <div className="container">
                        <div className="section-header">
                            <h2>All Government Schemes</h2>
                            <p>Complete list of agricultural schemes</p>
                        </div>

                        <div className="filter-bar">
                            <div className="search-box">
                                <i className="fas fa-search"></i>
                                <input
                                    type="text"
                                    placeholder="Search schemes..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>

                            <div className="filter-dropdown">
                                <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                                    <option value="all">All Types</option>
                                    <option value="central">Central Schemes</option>
                                    <option value="state">State Schemes</option>
                                    <option value="subsidy">Subsidies</option>
                                    <option value="insurance">Insurance</option>
                                    <option value="credit">Credit</option>
                                </select>
                            </div>
                        </div>

                        <div className="category-tabs">
                            <button
                                className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
                                onClick={() => setActiveTab('all')}
                            >
                                All
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'central' ? 'active' : ''}`}
                                onClick={() => setActiveTab('central')}
                            >
                                Central
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'state' ? 'active' : ''}`}
                                onClick={() => setActiveTab('state')}
                            >
                                State
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'subsidy' ? 'active' : ''}`}
                                onClick={() => setActiveTab('subsidy')}
                            >
                                Subsidy
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'insurance' ? 'active' : ''}`}
                                onClick={() => setActiveTab('insurance')}
                            >
                                Insurance
                            </button>
                        </div>

                        <div className="schemes-grid" id="allSchemesGrid">
                            {filteredSchemes.length > 0 ? (
                                filteredSchemes.map((scheme, index) => (
                                    <div key={index} className="scheme-card">
                                        <div className="scheme-icon">
                                            <i className={`fas ${scheme.icon}`}></i>
                                        </div>
                                        <h4>{scheme.name}</h4>
                                        <div className="scheme-ministry">{scheme.ministry}</div>
                                        <p className="scheme-description">{scheme.description}</p>
                                        <div className="scheme-details">
                                            {scheme.tags.map((tag, i) => (
                                                <span key={i} className="scheme-tag">{tag}</span>
                                            ))}
                                        </div>
                                        <div className="scheme-deadline">
                                            <i className="fas fa-calendar-alt"></i> Deadline: {scheme.deadline}
                                        </div>
                                        <div className="scheme-footer">
                                            <span className="scheme-benefit">{scheme.badge}</span>
                                            <button
                                                className="apply-btn"
                                                onClick={() => handleApplyClick(scheme.link, scheme.name)}
                                            >
                                                Apply <i className="fas fa-external-link-alt"></i>
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="no-results">
                                    <i className="fas fa-search"></i>
                                    <h3>No schemes found</h3>
                                    <p>Try adjusting your filters</p>
                                </div>
                            )}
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

export default Scheme