import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import './PrivateHeader.css'
import BackButton from './BackButton'
import logo from '../../assets/images/krishimitra-logo.png'

const PrivateHeader = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [user, setUser] = useState(null)
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
    const [cartCount, setCartCount] = useState(0)
    const location = useLocation()
    const navigate = useNavigate()

    const updateCartCount = () => {
        const mCart = JSON.parse(localStorage.getItem('marketplaceCart') || '[]')
        const eCart = JSON.parse(localStorage.getItem('equipmentCart') || '[]')
        setCartCount(mCart.length + eCart.length)
    }

    useEffect(() => {
        // Check if user is logged in
        const userData = JSON.parse(localStorage.getItem('user') || sessionStorage.getItem('user'))
        setUser(userData)
        updateCartCount()
    }, [location])

    useEffect(() => {
        window.addEventListener('storage', updateCartCount)
        return () => window.removeEventListener('storage', updateCartCount)
    }, [])

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    const closeMenu = () => {
        setIsMenuOpen(false)
    }

    const handleLogoutClick = () => {
        setShowLogoutConfirm(true)
        closeMenu()
    }

    const confirmLogout = () => {
        localStorage.removeItem('user')
        sessionStorage.removeItem('user')
        setUser(null)
        setShowLogoutConfirm(false)

        const toastEvent = new CustomEvent('showToast', {
            detail: { message: 'Logged out successfully!' }
        })
        window.dispatchEvent(toastEvent)

        setTimeout(() => {
            navigate('/')
        }, 1500)
    }

    const cancelLogout = () => {
        setShowLogoutConfirm(false)
    }

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            const navMenu = document.getElementById('privateNavMenu')
            const menuBtn = document.querySelector('.mobile-menu-btn')
            if (navMenu && menuBtn && !navMenu.contains(event.target) && !menuBtn.contains(event.target)) {
                setIsMenuOpen(false)
            }
        }

        document.addEventListener('click', handleClickOutside)
        return () => document.removeEventListener('click', handleClickOutside)
    }, [])

    // Close menu on resize if screen becomes large
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 991) {
                setIsMenuOpen(false)
            }
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const userName = user?.name || user?.email?.split('@')[0] || 'Farmer'

    // Navigation items
    const navItems = [
        { path: '/main', name: 'Dashboard', icon: 'fa-tachometer-alt' },
        { path: '/services', name: 'Services', icon: 'fa-cogs' },
        { path: '/blog', name: 'Blog', icon: 'fa-blog' },
        { path: '/faq', name: 'FAQ', icon: 'fa-question-circle' },
        { path: '/communityforum', name: 'Community', icon: 'fa-users' }
    ]

    return (
        <>
            <header className="private-header">
                <div className="container">
                    <div className="navbar">
                        {/* Logo Section */}
                        <div className="private-logo-section" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
                            <img src={logo} alt="Krishi Mitra Logo" className="logo" />
                            <div className="logo-text">
                                <h2>Krishi Mitra</h2>
                                <p>Smart Farming Platform</p>
                            </div>
                        </div>

                        {/* Mobile Menu Button */}
                        <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
                            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
                        </button>

                        {/* Navigation Links */}
                        <div className={`nav-links ${isMenuOpen ? 'show' : ''}`}>
                            {navItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={location.pathname === item.path ? 'active' : ''}
                                    onClick={closeMenu}
                                >
                                    <i className={`fas ${item.icon}`}></i> {item.name}
                                </Link>
                            ))}
                        </div>

                        {/* User Profile, Cart & Logout */}
                        <div className="user-section">
                            <BackButton />
                            <div className="cart-header-icon" onClick={() => navigate('/checkout')} style={{ cursor: 'pointer', position: 'relative', marginRight: '15px' }}>
                                <i className="fas fa-shopping-cart" style={{ fontSize: '1.2rem', color: 'var(--pine)' }}></i>
                                {cartCount > 0 && (
                                    <span className="cart-badge" style={{
                                        position: 'absolute',
                                        top: '-8px',
                                        right: '-8px',
                                        background: 'var(--danger)',
                                        color: 'white',
                                        fontSize: '0.7rem',
                                        padding: '2px 6px',
                                        borderRadius: '50%',
                                        fontWeight: 'bold',
                                        border: '2px solid white'
                                    }}>{cartCount}</span>
                                )}
                            </div>
                            <div className="user-info">
                                <i className="fas fa-user-circle"></i>
                                <span className="user-name">{userName}</span>
                            </div>
                            <button className="logout-btn" onClick={handleLogoutClick}>
                                <i className="fas fa-sign-out-alt"></i>
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Logout Confirmation Modal */}
            {showLogoutConfirm && (
                <div className="logout-modal-overlay">
                    <div className="logout-modal">
                        <div className="logout-modal-icon">
                            <i className="fas fa-sign-out-alt"></i>
                        </div>
                        <h3>Confirm Logout</h3>
                        <p>Are you sure you want to logout?</p>
                        <div className="logout-modal-actions">
                            <button className="btn-cancel" onClick={cancelLogout}>
                                <i className="fas fa-times"></i> Cancel
                            </button>
                            <button className="btn-confirm" onClick={confirmLogout}>
                                <i className="fas fa-check"></i> Yes, Logout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default PrivateHeader