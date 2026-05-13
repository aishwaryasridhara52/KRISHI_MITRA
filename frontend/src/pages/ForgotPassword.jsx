import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './ForgotPassword.css'
import logo from '../assets/images/krishimitra-logo.png'

const ForgotPassword = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const validateEmail = (email) => {
        return /\S+@\S+\.\S+/.test(email)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if (!email.trim()) {
            setError('Email is required')
            return
        }

        if (!validateEmail(email)) {
            setError('Please enter a valid email address')
            return
        }

        setIsLoading(true)

        try {
            const response = await fetch('http://localhost:5000/api/auth/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            })

            const data = await response.json()

            if (data.success) {
                setIsSubmitted(true)
                const toastEvent = new CustomEvent('showToast', {
                    detail: { message: 'Reset link sent to your email!' }
                })
                window.dispatchEvent(toastEvent)
            } else {
                setError(data.message || 'Something went wrong')
            }
        } catch (err) {
            setError('Connection failed. Please check if the server is running.')
        } finally {
            setIsLoading(false)
        }
    }

    const handleResend = async () => {
        setIsLoading(true)
        try {
            const response = await fetch('http://localhost:5000/api/auth/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            })
            const data = await response.json()
            if (data.success) {
                const toastEvent = new CustomEvent('showToast', {
                    detail: { message: 'Reset link resent successfully!' }
                })
                window.dispatchEvent(toastEvent)
            }
        } catch (err) {
            console.error('Resend failed', err)
        } finally {
            setIsLoading(false)
        }
    }

    const handleBackToLogin = () => {
        navigate('/login')
    }

    return (
        <div className="forgot-password-page">
            <div className="forgot-password-container">
                {/* Logo */}
                <div className="forgot-logo">
                    <img src={logo} alt="Krishi Mitra" />
                    <span>Krishi Mitra</span>
                </div>

                {!isSubmitted ? (
                    /* Step 1: Email Input Form */
                    <>
                        <div className="forgot-header">
                            <h1>Forgot Password?</h1>
                            <p>No worries! Enter your email address and we'll send you a password reset link.</p>
                        </div>

                        {error && (
                            <div className="error-message">
                                <i className="fas fa-exclamation-circle"></i>
                                <span>{error}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="forgot-form">
                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <div className="input-wrapper">
                                    <i className="fas fa-envelope input-icon"></i>
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="farmer@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className={`reset-btn ${isLoading ? 'loading' : ''}`}
                                disabled={isLoading}
                            >
                                {isLoading ? 'Sending...' : 'Send Reset Link'}
                            </button>
                        </form>

                        <div className="back-to-login">
                            <Link to="/login">
                                <i className="fas fa-arrow-left"></i> Back to Login
                            </Link>
                        </div>
                    </>
                ) : (
                    /* Step 2: Success Message */
                    <div className="success-container">
                        <div className="success-icon-wrapper">
                            <div className="success-icon-bg"></div>
                            <div className="success-icon">
                                <i className="fas fa-paper-plane"></i>
                            </div>
                        </div>

                        <h2>Check Your Email</h2>

                        <p className="success-message">
                            We've sent a secure password reset link to <br />
                            <strong>{email}</strong>
                        </p>

                        <div className="email-tips">
                            <p><i className="fas fa-clock"></i> The link will expire in 30 minutes</p>
                            <p><i className="fas fa-inbox"></i> Check your spam folder if you don't see it</p>
                            <p><i className="fas fa-shield-alt"></i> For security, please don't share this link</p>
                        </div>

                        <div className="success-actions">
                            <button
                                className="open-email-btn"
                                onClick={() => window.open('https://mail.google.com', '_blank')}
                            >
                                <i className="fab fa-google"></i> Open Gmail
                            </button>

                            <div className="secondary-actions">
                                <button
                                    className="resend-btn"
                                    onClick={handleResend}
                                    disabled={isLoading}
                                >
                                    {isLoading ? 'Sending...' : 'Resend Email'}
                                </button>

                                <button
                                    className="back-to-login-btn"
                                    onClick={handleBackToLogin}
                                >
                                    Back to Login
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Security Note */}
                <div className="security-note">
                    <i className="fas fa-lock"></i>
                    <span>Your account security is our top priority</span>
                </div>
            </div>
        </div>
    )
}

export default ForgotPassword