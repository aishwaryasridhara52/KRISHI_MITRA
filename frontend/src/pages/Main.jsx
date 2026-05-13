import React, { useState, useEffect, useRef } from 'react'
import {
    Link,
    useNavigate,
    useLocation
} from 'react-router-dom'

import PrivateHeader from '../components/common/PrivateHeader'
import PrivateFooter from '../components/common/PrivateFooter'
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'

import './Main.css'

const Main = () => {

    const navigate = useNavigate()
    const location = useLocation()

    const [user, setUser] = useState(null)

    const [chatbotOpen, setChatbotOpen] = useState(false)

    const [messages, setMessages] = useState([
        {
            type: 'bot',
            content:
                "नमस्ते! I'm Krushi Sahayak 🇮🇳\nAsk me about crops, weather, schemes, or farming practices!",
            time: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
            })
        }
    ])

    const [inputMessage, setInputMessage] = useState('')

    const messagesEndRef = useRef(null)

    /* AUTO SCROLL CHAT */
    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({
                behavior: 'smooth'
            })
        }
    }, [messages])

    /* CHECK LOGIN */
    useEffect(() => {

        const userData = JSON.parse(
            localStorage.getItem('user') ||
            sessionStorage.getItem('user')
        )

        if (!userData) {
            navigate('/login')
            return
        }

        setUser(userData)

        setTimeout(() => {

            const toastEvent = new CustomEvent(
                'showToast',
                {
                    detail: {
                        message:
                            'Welcome to your dashboard!'
                    }
                }
            )

            window.dispatchEvent(toastEvent)

        }, 1000)

    }, [navigate])

    /* HASH SCROLL */
    useEffect(() => {

        if (location.hash) {

            const element =
                document.querySelector(location.hash)

            if (element) {

                setTimeout(() => {

                    element.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    })

                }, 100)
            }
        }

    }, [location])

    const quickStats = [
        {
            icon: 'fa-seedling',
            label: 'Active Crops',
            value: '4'
        },
        {
            icon: 'fa-tractor',
            label: 'Equipment Rented',
            value: '2'
        },
        {
            icon: 'fa-rupee-sign',
            label: 'Monthly Earnings',
            value: '₹45,200'
        },
        {
            icon: 'fa-check-circle',
            label: 'Schemes Applied',
            value: '3'
        }
    ]

    const featuredServices = [
        {
            icon: 'fa-satellite',
            title: 'Smart Crop Monitoring',
            description:
                'Track crop health, pests, and irrigation in real-time',
            link: '/crop'
        },
        {
            icon: 'fa-store',
            title: 'Marketplace',
            description:
                'Buy and sell produce directly with fair prices',
            link: '/marketplace'
        },
        {
            icon: 'fa-gamepad',
            title: 'Farmer Games',
            description:
                'Learn farming through fun quizzes and memory games',
            link: '/farmer-games'
        }
    ]

    const quickActions = [
        {
            icon: 'fa-magnifying-glass',
            title: 'Check Schemes',
            description:
                'Find government schemes',
            link: '/scheme'
        },
        {
            icon: 'fa-store',
            title: 'Marketplace',
            description:
                'Buy & sell produce',
            link: '/marketplace'
        },
        {
            icon: 'fa-cloud-sun',
            title: 'Weather',
            description:
                '7-day forecast',
            link: '/weather'
        },
        {
            icon: 'fa-users',
            title: 'Community',
            description:
                'Connect with farmers',
            link: '/communityforum'
        }
    ]

    const quickReplies = [
        {
            text: '🌱 Best crops?',
            query:
                'What are the best crops for this season?'
        },
        {
            text: '💰 PM-KISAN',
            query:
                'Tell me about PM-KISAN scheme'
        },
        {
            text: '🧪 Soil health',
            query:
                'How to check soil health?'
        },
        {
            text: '⛅ Weather',
            query:
                'Weather forecast for farming'
        }
    ]

    const getBotResponse = () => {
        return "I'm here to help with crops, weather, schemes and farming practices!"
    }

    const sendMessage = () => {

        if (!inputMessage.trim()) return

        const userMsg = {
            type: 'user',
            content: inputMessage,
            time: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
            })
        }

        setMessages(prev => [
            ...prev,
            userMsg
        ])

        setInputMessage('')

        setTimeout(() => {

            const botMsg = {
                type: 'bot',
                content: getBotResponse(),
                time: new Date().toLocaleTimeString(
                    [],
                    {
                        hour: '2-digit',
                        minute: '2-digit'
                    }
                )
            }

            setMessages(prev => [
                ...prev,
                botMsg
            ])

        }, 800)
    }

    const sendQuickReply = (query) => {
        setInputMessage(query)
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            sendMessage()
        }
    }

    const userName =
        user?.name ||
        user?.email?.split('@')[0] ||
        'Farmer'

    return (
        <>
            <PrivateHeader />

            <main className="main-dashboard">

                {/* WELCOME BANNER */}
                <section className="welcome-banner">

                    <div className="container">

                        <div className="welcome-container">

                            <div className="welcome-text">

                                <h1>
                                    Welcome back,
                                    <span className="user-name-display">
                                        {' '} {userName}
                                    </span> 👋
                                </h1>

                                <p>
                                    Your farm is growing well today.
                                </p>

                            </div>

                            <div className="welcome-stats">

                                <div className="stat-item">
                                    <div className="stat-number">
                                        12.5L+
                                    </div>

                                    <div className="stat-label">
                                        Farmers
                                    </div>
                                </div>

                                <div className="stat-item">
                                    <div className="stat-number">
                                        5.2K+
                                    </div>

                                    <div className="stat-label">
                                        Buyers
                                    </div>
                                </div>

                                <div className="stat-item">
                                    <div className="stat-number">
                                        ₹892Cr
                                    </div>

                                    <div className="stat-label">
                                        Trade
                                    </div>
                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/* FARM AT A GLANCE */}
                <section
                    id="farm-at-a-glance"
                    className="farm-strip-section"
                >

                    <div className="container">

                        <div className="section-header">
                            <h2>
                                Your Farm at a Glance
                            </h2>

                            <p>
                                Track your farm performance instantly
                            </p>
                        </div>

                        <div className="farm-strip">

                            {quickStats.map(
                                (stat, index) => (

                                    <div
                                        key={index}
                                        className="farm-strip-item"
                                    >

                                        <div className="farm-strip-icon">
                                            <i
                                                className={`fas ${stat.icon}`}
                                            ></i>
                                        </div>

                                        <div className="farm-strip-content">

                                            <span className="farm-strip-label">
                                                {stat.label}
                                            </span>

                                            <h3>
                                                {stat.value}
                                            </h3>

                                        </div>

                                    </div>
                                )
                            )}

                        </div>

                    </div>

                </section>

                {/* FEATURED SERVICES */}
                <section
                    id="featured-services"
                    className="featured-section"
                >

                    <div className="container">

                        <div className="section-header">

                            <h2>
                                Featured Services
                            </h2>

                            <p>
                                Popular tools for smarter farming
                            </p>

                        </div>

                        <div className="featured-grid">

                            {featuredServices.map(
                                (service, index) => (

                                    <div
                                        key={index}
                                        className="featured-card"
                                    >

                                        <div className="featured-icon">
                                            <i
                                                className={`fas ${service.icon}`}
                                            ></i>
                                        </div>

                                        <h3>
                                            {service.title}
                                        </h3>

                                        <p>
                                            {service.description}
                                        </p>

                                        <Link
                                            to={service.link}
                                            className="featured-link"
                                        >
                                            Explore

                                            <i className="fas fa-arrow-right"></i>
                                        </Link>

                                    </div>
                                )
                            )}

                        </div>

                    </div>

                </section>

                {/* QUICK ACTIONS */}
                <section
                    id="quick-actions"
                    className="quick-actions"
                >

                    <div className="container">

                        <div className="section-header">

                            <h2>
                                Quick Actions
                            </h2>

                            <p>
                                Choose what you want to do
                            </p>

                        </div>

                        <div className="actions-grid">

                            {quickActions.map(
                                (action, index) => (

                                    <Link
                                        key={index}
                                        to={action.link}
                                        className="action-card"
                                    >

                                        <i
                                            className={`fas ${action.icon}`}
                                        ></i>

                                        <h4>
                                            {action.title}
                                        </h4>

                                        <p>
                                            {action.description}
                                        </p>

                                    </Link>
                                )
                            )}

                        </div>

                    </div>

                </section>

            </main>

            <PrivateFooter />

            <ScrollToTop />

            <Toast />
        </>
    )
}

export default Main