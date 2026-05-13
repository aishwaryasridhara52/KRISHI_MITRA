import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PrivateHeader from '../components/common/PrivateHeader' // Changed from PublicHeader
import Footer from '../components/common/Footer'
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import './FAQ.css'

const FAQ = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [activeCategory, setActiveCategory] = useState('all')
    const [openItems, setOpenItems] = useState({})

    useEffect(() => {
        // Check if user is logged in (FAQ requires authentication)
        const userData = JSON.parse(localStorage.getItem('user') || sessionStorage.getItem('user'))

        if (!userData) {
            // Redirect to login if not authenticated
            navigate('/login')
            return
        }

        setUser(userData)

        // Show welcome toast
        setTimeout(() => {
            showToast(`Welcome, ${userData.name?.split(' ')[0] || 'Farmer'}! Need help?`)
        }, 1000)
    }, [navigate])

    const showToast = (message) => {
        const toastEvent = new CustomEvent('showToast', {
            detail: { message }
        })
        window.dispatchEvent(toastEvent)
    }

    const categories = [
        { id: 'all', name: 'All Questions', icon: 'fa-globe' },
        { id: 'account', name: 'Account & Registration', icon: 'fa-user-circle' },
        { id: 'services', name: 'Services', icon: 'fa-cogs' },
        { id: 'marketplace', name: 'Marketplace', icon: 'fa-store' },
        { id: 'schemes', name: 'Government Schemes', icon: 'fa-gov' },
        { id: 'payments', name: 'Payments & Fees', icon: 'fa-credit-card' },
        { id: 'technical', name: 'Technical Support', icon: 'fa-laptop' }
    ]

    const faqData = [
        // Account & Registration
        {
            id: 1,
            category: 'account',
            question: 'How do I create an account on Krishi Mitra?',
            answer: 'Creating an account is simple! Click on the "Join Free" button on the homepage, fill in your details (name, email, phone number), and complete the registration process. You can also sign up using your Google or Facebook account for quicker access.'
        },
        {
            id: 2,
            category: 'account',
            question: 'Is registration free?',
            answer: 'Yes, registration on Krishi Mitra is completely free. All basic features including crop monitoring, weather updates, and scheme eligibility checker are available at no cost.'
        },
        {
            id: 3,
            category: 'account',
            question: 'I forgot my password. How can I reset it?',
            answer: 'Click on "Login" and then select "Forgot Password". Enter your registered email address, and we\'ll send you a password reset link. Follow the instructions to set a new password.'
        },
        {
            id: 4,
            category: 'account',
            question: 'Can I delete my account?',
            answer: 'Yes, you can delete your account by going to Profile Settings and selecting "Delete Account". Please note that this action is permanent and all your data will be removed from our system.'
        },

        // Services
        {
            id: 5,
            category: 'services',
            question: 'What services does Krishi Mitra offer?',
            answer: 'Krishi Mitra offers a comprehensive suite of services including: Smart Crop Monitoring (satellite-based), Weather Forecasts, Pest Detection, Marketplace for buying/selling produce, Government Scheme Information, Equipment Rental, Community Forum, and Supply Chain Support.'
        },
        {
            id: 6,
            category: 'services',
            question: 'How accurate is the crop monitoring?',
            answer: 'Our crop monitoring uses high-resolution satellite imagery and AI algorithms with 90-95% accuracy. We provide NDVI vegetation maps, pest alerts, and irrigation recommendations based on real-time data.'
        },
        {
            id: 7,
            category: 'services',
            question: 'Is the weather forecast reliable?',
            answer: 'Yes, we provide hyperlocal weather forecasts with 7-day predictions. Our data is sourced from multiple meteorological sources and calibrated for agricultural needs with 85-90% accuracy.'
        },

        // Marketplace
        {
            id: 8,
            category: 'marketplace',
            question: 'How do I sell my produce on the marketplace?',
            answer: 'To sell your produce: Login to your account, go to Marketplace, click on "List Product", add details about your produce (type, quantity, price, photos), and publish. Buyers can then contact you directly through the platform.'
        },
        {
            id: 9,
            category: 'marketplace',
            question: 'Is there any commission on sales?',
            answer: 'Krishi Mitra charges a nominal commission of 2-3% on successful transactions to maintain platform quality. This is significantly lower than traditional mandi fees.'
        },
        {
            id: 10,
            category: 'marketplace',
            question: 'How do I ensure secure payments?',
            answer: 'We offer secure payment options including bank transfers, UPI, and digital wallets. For high-value transactions, we recommend using our escrow service that protects both buyers and sellers.'
        },

        // Government Schemes
        {
            id: 11,
            category: 'schemes',
            question: 'How do I check my eligibility for PM-KISAN?',
            answer: 'Visit our Schemes page, enter your state and land details in the eligibility checker. Our tool will instantly show you all schemes you qualify for, including PM-KISAN, with detailed application steps.'
        },
        {
            id: 12,
            category: 'schemes',
            question: 'Can I apply for schemes through Krishi Mitra?',
            answer: 'Yes, we provide assisted application support for major schemes. Our team helps you with documentation and online submission. Some schemes may require you to visit the official portal for final submission.'
        },
        {
            id: 13,
            category: 'schemes',
            question: 'What documents do I need for scheme applications?',
            answer: 'Commonly required documents include: Aadhaar card, land records, bank account details, passport size photos, and proof of farming activity. Requirements vary by scheme.'
        },

        // Payments & Fees
        {
            id: 14,
            category: 'payments',
            question: 'What payment methods are accepted?',
            answer: 'We accept all major payment methods: UPI (Google Pay, PhonePe, Paytm), credit/debit cards, net banking, and bank transfers. All payments are processed securely.'
        },
        {
            id: 15,
            category: 'payments',
            question: 'Are there any hidden charges?',
            answer: 'No, there are no hidden charges. All fees are clearly displayed before you proceed with any transaction. Our free services will always remain free.'
        },
        {
            id: 16,
            category: 'payments',
            question: 'How long does refund processing take?',
            answer: 'Refunds are typically processed within 5-7 business days after approval. The time may vary depending on your bank\'s processing times.'
        },

        // Technical Support
        {
            id: 17,
            category: 'technical',
            question: 'The app is not loading properly. What should I do?',
            answer: 'Try these steps: Clear your browser cache, update to the latest version of the app, check your internet connection, or try accessing from a different browser. If the issue persists, contact our support team.'
        },
        {
            id: 18,
            category: 'technical',
            question: 'How do I update my profile information?',
            answer: 'Login to your account, go to "Profile Settings" from the dropdown menu. You can edit your personal details, farm information, and preferences there. Don\'t forget to save changes.'
        },
        {
            id: 19,
            category: 'technical',
            question: 'I\'m not receiving email notifications. Why?',
            answer: 'Check your spam/junk folder first. Then verify that your email address is correctly entered in profile settings. You can also update notification preferences in Settings > Notifications.'
        }
    ]

    const filteredFAQs = faqData.filter(faq => {
        const matchesSearch = searchTerm === '' ||
            faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesCategory = activeCategory === 'all' || faq.category === activeCategory

        return matchesSearch && matchesCategory
    })

    const toggleItem = (id) => {
        setOpenItems(prev => ({
            ...prev,
            [id]: !prev[id]
        }))
    }

    const handleSearch = (e) => {
        setSearchTerm(e.target.value)
        // Reset open items when searching
        setOpenItems({})
    }

    const handleCategoryChange = (categoryId) => {
        setActiveCategory(categoryId)
        setOpenItems({})
        showToast(`Showing ${categories.find(c => c.id === categoryId)?.name}`)
    }

    const getCategoryIcon = (category) => {
        const cat = categories.find(c => c.id === category)
        return cat ? cat.icon : 'fa-question-circle'
    }

    const userName = user?.name || user?.email?.split('@')[0] || 'Farmer'

    return (
        <>
            <PrivateHeader /> {/* Changed from PublicHeader */}
            <main className="faq-page">
                {/* Page Header */}
                <section className="page-header">
                    <div className="container">
                        <h1><i className="fas fa-question-circle"></i> Frequently Asked Questions</h1>
                        <p>Find answers to common questions about Krishi Mitra</p>
                        {user && (
                            <div className="welcome-badge">
                                <i className="fas fa-leaf"></i> Hello, {userName}!
                            </div>
                        )}
                    </div>
                </section>

                {/* Search Section */}
                <section className="search-section">
                    <div className="container">
                        <div className="search-container">
                            <div className="search-box">
                                <i className="fas fa-search"></i>
                                <input
                                    type="text"
                                    placeholder="Search FAQs..."
                                    value={searchTerm}
                                    onChange={handleSearch}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Main Content */}
                <section className="faq-content-section">
                    <div className="container">
                        <div className="faq-layout">
                            {/* Categories Sidebar */}
                            <aside className="categories-sidebar">
                                <h3>Categories</h3>
                                <ul className="category-list">
                                    {categories.map(category => (
                                        <li
                                            key={category.id}
                                            className={`category-item ${activeCategory === category.id ? 'active' : ''}`}
                                            onClick={() => handleCategoryChange(category.id)}
                                        >
                                            <i className={`fas ${category.icon}`}></i>
                                            <span>{category.name}</span>
                                            <span className="category-count">
                                                {faqData.filter(f => f.category === category.id || category.id === 'all').length}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                {/* Contact Card */}
                                <div className="contact-card-sidebar">
                                    <i className="fas fa-headset"></i>
                                    <h4>Still have questions?</h4>
                                    <p>Our support team is here to help</p>
                                    <Link to="/contact" className="contact-btn">
                                        <i className="fas fa-envelope"></i> Contact Us
                                    </Link>
                                </div>
                            </aside>

                            {/* FAQ Items */}
                            <div className="faq-items-container">
                                {filteredFAQs.length > 0 ? (
                                    filteredFAQs.map(faq => (
                                        <div key={faq.id} className="faq-item">
                                            <div
                                                className={`faq-question ${openItems[faq.id] ? 'open' : ''}`}
                                                onClick={() => toggleItem(faq.id)}
                                            >
                                                <div className="question-left">
                                                    <i className={`fas ${getCategoryIcon(faq.category)}`}></i>
                                                    <h4>{faq.question}</h4>
                                                </div>
                                                <i className={`fas fa-chevron-${openItems[faq.id] ? 'up' : 'down'}`}></i>
                                            </div>
                                            <div className={`faq-answer ${openItems[faq.id] ? 'open' : ''}`}>
                                                <p>{faq.answer}</p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="no-results">
                                        <i className="fas fa-search"></i>
                                        <h3>No FAQs found</h3>
                                        <p>Try adjusting your search or browse different categories</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Still Need Help */}
                <section className="help-section">
                    <div className="container">
                        <div className="help-content">
                            <h2>Still Need Help?</h2>
                            <p>Can't find what you're looking for? Our support team is ready to assist you.</p>
                            <div className="help-options">
                                <Link to="/contact" className="help-card">
                                    <i className="fas fa-envelope"></i>
                                    <h4>Email Support</h4>
                                    <p>Get a response within 24 hours</p>
                                    <span>support@krishimitra.com</span>
                                </Link>
                                <Link to="/contact" className="help-card">
                                    <i className="fas fa-phone"></i>
                                    <h4>Phone Support</h4>
                                    <p>Mon-Fri, 9AM-6PM</p>
                                    <span>+91 98765 43210</span>
                                </Link>
                                <Link to="/community-forum" className="help-card">
                                    <i className="fas fa-users"></i>
                                    <h4>Community Forum</h4>
                                    <p>Ask fellow farmers</p>
                                    <span>Join Discussion →</span>
                                </Link>
                            </div>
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

export default FAQ