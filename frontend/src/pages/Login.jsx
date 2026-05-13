import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Login.css'
import logo from '../assets/images/krishi mitra.png'

const Login = () => {
    const navigate = useNavigate()

    const [showPassword, setShowPassword] = useState(false)

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false
    })

    const [errors, setErrors] = useState({})
    const [isLoading, setIsLoading] = useState(false)

    const handleChange = (e) => {
        const { type, name, value, checked } = e.target

        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }))

        // Clear field error
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
    }

    const validateForm = () => {
        const newErrors = {}

        if (!formData.email) {
            newErrors.email = 'Email is required'
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email'
        }

        if (!formData.password) {
            newErrors.password = 'Password is required'
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters'
        }

        return newErrors
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const newErrors = validateForm()

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }

        setIsLoading(true)

        // Simulate API Login
        setTimeout(() => {

            setIsLoading(false)

            // Get registered user data
            const registeredUser = JSON.parse(
                sessionStorage.getItem('newUser')
            )

            // Default role
            let userRole = 'Farmer'

            if (registeredUser?.userType) {

                if (registeredUser.userType === 'buyer') {
                    userRole = 'Buyer / Retailer'
                }

                else if (registeredUser.userType === 'supplier') {
                    userRole = 'Equipment Supplier'
                }

                else if (registeredUser.userType === 'expert') {
                    userRole = 'Agronomist'
                }

                else {
                    userRole = 'Farmer'
                }
            }

            // Store Logged In User
            const userData = {
                email: formData.email,
                name: userRole,
                userType: registeredUser?.userType || 'farmer'
            }

            if (formData.rememberMe) {
                localStorage.setItem(
                    'user',
                    JSON.stringify(userData)
                )
            } else {
                sessionStorage.setItem(
                    'user',
                    JSON.stringify(userData)
                )
            }

            // Toast Message
            const toastEvent = new CustomEvent('showToast', {
                detail: {
                    message: 'Login successful! Redirecting...'
                }
            })

            window.dispatchEvent(toastEvent)

            // Redirect
            setTimeout(() => {
                navigate('/main')
            }, 1500)

        }, 1200)
    }

    return (
        <div className="login-page">

            <div className="login-container">

                {/* Logo */}
                <div className="logo-section">

                    <img
                        src={logo}
                        alt="Krishi Mitra"
                    />

                    <div className="logo-text">
                        <h1>Krishi Mitra</h1>
                        <p>
                            Friendship that feeds your fields
                        </p>
                    </div>

                </div>

                {/* Header */}
                <div className="login-header">
                    <h4>
                        Sign in to continue your farming journey
                    </h4>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit}>

                    {/* Email */}
                    <div className="form-group">

                        <label>Email Address</label>

                        <div className="input-wrapper">

                            <i className="fas fa-envelope input-icon"></i>

                            <input
                                type="email"
                                name="email"
                                placeholder="farmer@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                className={errors.email ? 'error' : ''}
                            />

                        </div>

                        {errors.email && (
                            <span className="error-text">
                                {errors.email}
                            </span>
                        )}

                    </div>

                    {/* Password */}
                    <div className="form-group">

                        <label>Password</label>

                        <div className="input-wrapper">

                            <i className="fas fa-lock input-icon"></i>

                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                className={errors.password ? 'error' : ''}
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                <i
                                    className={`far fa-eye${showPassword ? '-slash' : ''
                                        }`}
                                ></i>
                            </button>

                        </div>

                        {errors.password && (
                            <span className="error-text">
                                {errors.password}
                            </span>
                        )}

                    </div>

                    {/* Remember Me */}
                    <div className="form-options">

                        <label className="remember-me">

                            <input
                                type="checkbox"
                                name="rememberMe"
                                checked={formData.rememberMe}
                                onChange={handleChange}
                            />

                            <span>Remember me</span>

                        </label>

                        <Link
                            to="/forgotpassword"
                            className="forgot-link"
                        >
                            Forgot Password?
                        </Link>

                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className={`login-btn ${isLoading ? 'loading' : ''
                            }`}
                        disabled={isLoading}
                    >
                        {isLoading
                            ? 'Signing in...'
                            : 'Sign In'}
                    </button>

                </form>

                {/* Register */}
                <div className="register-link">

                    Don't have an account?

                    <Link to="/register">
                        {' '}Create Account
                    </Link>

                </div>

                {/* Back */}
                <div className="back-home">

                    <Link to="/">
                        <i className="fas fa-arrow-left"></i>
                        {' '}Back to Home
                    </Link>

                </div>

            </div>

        </div>
    )
}

export default Login