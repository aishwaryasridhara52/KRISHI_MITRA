import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Register.css'
import logo from '../assets/images/krishi mitra.png'

const Register = () => {
    const navigate = useNavigate()

    const [currentStep, setCurrentStep] = useState(1)

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        userType: '',
        state: '',
        district: '',
        landHolding: '',
        password: '',
        confirmPassword: '',
        terms: false,
        updates: true
    })

    const [errors, setErrors] = useState({})

    const [passwordStrength, setPasswordStrength] = useState({
        width: '0%',
        text: 'Enter password',
        color: '#b84a4a'
    })

    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const [isLoading, setIsLoading] = useState(false)

    const [alertMessage, setAlertMessage] = useState({
        type: '',
        message: '',
        show: false
    })

    useEffect(() => {
        if (
            localStorage.getItem('user') ||
            sessionStorage.getItem('user')
        ) {
            navigate('/main')
        }
    }, [navigate])

    const handleChange = (e) => {
        const { id, value, type, checked } = e.target

        setFormData(prev => ({
            ...prev,
            [id]: type === 'checkbox' ? checked : value
        }))

        if (errors[id]) {
            setErrors(prev => ({
                ...prev,
                [id]: ''
            }))
        }
    }

    const checkPasswordStrength = (password) => {
        let strength = 0

        if (password.length >= 6) strength += 25
        if (password.match(/[a-z]/)) strength += 25
        if (password.match(/[A-Z]/)) strength += 25
        if (password.match(/[0-9]/)) strength += 15
        if (password.match(/[^a-zA-Z0-9]/)) strength += 10

        strength = Math.min(100, strength)

        let text = 'Weak password'
        let color = '#b84a4a'

        if (strength >= 70) {
            text = 'Strong password'
            color = '#2f5e3a'
        } else if (strength >= 40) {
            text = 'Medium password'
            color = '#e5a636'
        }

        setPasswordStrength({
            width: `${strength}%`,
            text,
            color
        })
    }

    const handlePasswordChange = (e) => {
        const password = e.target.value

        setFormData(prev => ({
            ...prev,
            password
        }))

        checkPasswordStrength(password)
    }

    const validateStep1 = () => {
        const newErrors = {}

        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Full name is required'
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required'
        } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
            newErrors.email = 'Valid email is required'
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Mobile number is required'
        } else if (!/^\d{10}$/.test(formData.phone)) {
            newErrors.phone = '10-digit mobile number required'
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    const validateStep2 = () => {
        const newErrors = {}

        if (!formData.userType) {
            newErrors.userType = 'Please select your role'
        }

        if (!formData.state) {
            newErrors.state = 'Please select your state'
        }

        if (!formData.district.trim()) {
            newErrors.district = 'District is required'
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    const validateStep3 = () => {
        const newErrors = {}

        if (!formData.password) {
            newErrors.password = 'Password is required'
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters'
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match'
        }

        if (!formData.terms) {
            newErrors.terms = 'You must accept the Terms & Privacy'
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    const nextStep = (step) => {
        let isValid = false

        if (step === 2) {
            isValid = validateStep1()
        } else if (step === 3) {
            isValid = validateStep2()
        }

        if (isValid) {
            setCurrentStep(step)

            setAlertMessage({
                show: false,
                message: '',
                type: ''
            })
        }
    }

    const prevStep = (step) => {
        setCurrentStep(step)

        setAlertMessage({
            show: false,
            message: '',
            type: ''
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!validateStep3()) {
            return
        }

        setIsLoading(true)

        setAlertMessage({
            show: false,
            message: '',
            type: ''
        })

        setTimeout(() => {
            setIsLoading(false)

            const userData = {
                name: formData.fullName,
                email: formData.email,
                phone: formData.phone,
                userType: formData.userType,
                state: formData.state,
                district: formData.district,
                landHolding: formData.landHolding || 0,
                updates: formData.updates
            }

            // SAVE USER
            sessionStorage.setItem(
                'user',
                JSON.stringify(userData)
            )

            setAlertMessage({
                type: 'success',
                message: 'Account created successfully!',
                show: true
            })

            setTimeout(() => {
                navigate('/main')
            }, 1500)

        }, 1200)
    }

    const togglePasswordVisibility = (field) => {
        if (field === 'password') {
            setShowPassword(!showPassword)
        } else {
            setShowConfirmPassword(!showConfirmPassword)
        }
    }

    return (
        <div className="register-page">

            <div className="register-card">

                {/* LEFT PANEL */}
                <div className="brand-panel">

                    <div className="brand-logo">
                        <img src={logo} alt="Krishi Mitra" />
                        <span>Krishi Mitra</span>
                    </div>

                    <div className="brand-quote">

                        <h3>
                            Empowering
                            <br />
                            Indian farmers
                        </h3>

                        <p>
                            Join 12.5L+ farmers accessing AI insights,
                            fair prices & government schemes.
                        </p>

                        <div className="brand-stats">

                            <div className="stat-item">
                                <span className="stat-num">12.5L+</span>
                                <span className="stat-label">Farmers</span>
                            </div>

                            <div className="stat-item">
                                <span className="stat-num">₹892Cr</span>
                                <span className="stat-label">Trade</span>
                            </div>

                        </div>

                    </div>

                </div>

                {/* RIGHT PANEL */}
                <div className="form-panel">

                    {/* STEP INDICATOR */}
                    <div className="step-indicator">
                        <span className={`step-dot ${currentStep >= 1 ? 'active' : ''}`}></span>
                        <span className={`step-dot ${currentStep >= 2 ? 'active' : ''}`}></span>
                        <span className={`step-dot ${currentStep >= 3 ? 'active' : ''}`}></span>
                    </div>

                    <h2>Create account</h2>

                    <p className="form-desc">
                        Step {currentStep} of 3 —
                        {
                            currentStep === 1
                                ? ' basic details'
                                : currentStep === 2
                                    ? ' farm details'
                                    : ' security'
                        }
                    </p>

                    {/* ALERT */}
                    {alertMessage.show && (
                        <div className={`alert-message ${alertMessage.type === 'success'
                            ? 'alert-success'
                            : 'alert-error'
                            } show`}>

                            <i className={`fas ${alertMessage.type === 'success'
                                ? 'fa-check-circle'
                                : 'fa-exclamation-circle'
                                }`}>
                            </i>

                            <span>{alertMessage.message}</span>

                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        {/* STEP 1 */}
                        <div className={`form-step ${currentStep === 1 ? 'active-step' : ''}`}>

                            <div className="form-group">
                                <label>Full name</label>

                                <div className="input-wrapper">
                                    <i className="fas fa-user input-icon"></i>

                                    <input
                                        type="text"
                                        id="fullName"
                                        placeholder="e.g. Gurpreet Singh"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        className={errors.fullName ? 'error' : ''}
                                    />
                                </div>

                                {errors.fullName &&
                                    <span className="error-text">
                                        {errors.fullName}
                                    </span>
                                }
                            </div>

                            <div className="form-group">
                                <label>Email address</label>

                                <div className="input-wrapper">
                                    <i className="fas fa-envelope input-icon"></i>

                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="farmer@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={errors.email ? 'error' : ''}
                                    />
                                </div>

                                {errors.email &&
                                    <span className="error-text">
                                        {errors.email}
                                    </span>
                                }
                            </div>

                            <div className="form-group">
                                <label>Mobile number</label>

                                <div className="input-wrapper">
                                    <i className="fas fa-phone input-icon"></i>

                                    <input
                                        type="tel"
                                        id="phone"
                                        placeholder="9876543210"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className={errors.phone ? 'error' : ''}
                                    />
                                </div>

                                {errors.phone &&
                                    <span className="error-text">
                                        {errors.phone}
                                    </span>
                                }
                            </div>

                            <div className="form-navigation">
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={() => nextStep(2)}
                                >
                                    Continue
                                    <i className="fas fa-arrow-right"></i>
                                </button>
                            </div>

                        </div>

                        {/* STEP 2 */}
                        <div className={`form-step ${currentStep === 2 ? 'active-step' : ''}`}>

                            <div className="form-group">

                                <label>I am a</label>

                                <div className="input-wrapper">
                                    <i className="fas fa-user-tag input-icon"></i>

                                    <select
                                        id="userType"
                                        value={formData.userType}
                                        onChange={handleChange}
                                        className={errors.userType ? 'error' : ''}
                                    >
                                        <option value="">Select role</option>
                                        <option value="farmer">Farmer</option>
                                        <option value="buyer">Buyer / Retailer</option>
                                        <option value="supplier">Equipment Supplier</option>
                                        <option value="expert">Agronomist</option>
                                    </select>
                                </div>

                                {errors.userType &&
                                    <span className="error-text">
                                        {errors.userType}
                                    </span>
                                }

                            </div>

                            <div className="form-group">

                                <label>State</label>

                                <div className="input-wrapper">

                                    <i className="fas fa-map-marker-alt input-icon"></i>

                                    <select
                                        id="state"
                                        value={formData.state}
                                        onChange={handleChange}
                                        className={errors.state ? 'error' : ''}
                                    >

                                        <option value="">Select state</option>

                                        <option value="andhra pradesh">Andhra Pradesh</option>
                                        <option value="arunachal pradesh">Arunachal Pradesh</option>
                                        <option value="assam">Assam</option>
                                        <option value="bihar">Bihar</option>
                                        <option value="chhattisgarh">Chhattisgarh</option>
                                        <option value="goa">Goa</option>
                                        <option value="gujarat">Gujarat</option>
                                        <option value="haryana">Haryana</option>
                                        <option value="himachal pradesh">Himachal Pradesh</option>
                                        <option value="jharkhand">Jharkhand</option>
                                        <option value="karnataka">Karnataka</option>
                                        <option value="kerala">Kerala</option>
                                        <option value="madhya pradesh">Madhya Pradesh</option>
                                        <option value="maharashtra">Maharashtra</option>
                                        <option value="manipur">Manipur</option>
                                        <option value="meghalaya">Meghalaya</option>
                                        <option value="mizoram">Mizoram</option>
                                        <option value="nagaland">Nagaland</option>
                                        <option value="odisha">Odisha</option>
                                        <option value="punjab">Punjab</option>
                                        <option value="rajasthan">Rajasthan</option>
                                        <option value="sikkim">Sikkim</option>
                                        <option value="tamil nadu">Tamil Nadu</option>
                                        <option value="telangana">Telangana</option>
                                        <option value="tripura">Tripura</option>
                                        <option value="uttar pradesh">Uttar Pradesh</option>
                                        <option value="uttarakhand">Uttarakhand</option>
                                        <option value="west bengal">West Bengal</option>

                                        <option value="andaman and nicobar islands">
                                            Andaman and Nicobar Islands
                                        </option>

                                        <option value="chandigarh">
                                            Chandigarh
                                        </option>

                                        <option value="dadra and nagar haveli and daman and diu">
                                            Dadra and Nagar Haveli and Daman and Diu
                                        </option>

                                        <option value="delhi">
                                            Delhi
                                        </option>

                                        <option value="jammu and kashmir">
                                            Jammu and Kashmir
                                        </option>

                                        <option value="ladakh">
                                            Ladakh
                                        </option>

                                        <option value="lakshadweep">
                                            Lakshadweep
                                        </option>

                                        <option value="puducherry">
                                            Puducherry
                                        </option>

                                    </select>

                                </div>

                                {errors.state &&
                                    <span className="error-text">
                                        {errors.state}
                                    </span>
                                }

                            </div>

                            <div className="form-group">

                                <label>District / City</label>

                                <div className="input-wrapper">

                                    <i className="fas fa-city input-icon"></i>

                                    <input
                                        type="text"
                                        id="district"
                                        placeholder="e.g. Amritsar"
                                        value={formData.district}
                                        onChange={handleChange}
                                        className={errors.district ? 'error' : ''}
                                    />

                                </div>

                                {errors.district &&
                                    <span className="error-text">
                                        {errors.district}
                                    </span>
                                }

                            </div>

                            <div className="form-group">

                                <label>
                                    Land holding (acres) — optional
                                </label>

                                <div className="input-wrapper">

                                    <i className="fas fa-tractor input-icon"></i>

                                    <input
                                        type="number"
                                        step="0.1"
                                        id="landHolding"
                                        placeholder="2.5"
                                        value={formData.landHolding}
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                            <div className="form-navigation">

                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    onClick={() => prevStep(1)}
                                >
                                    <i className="fas fa-arrow-left"></i>
                                    Back
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={() => nextStep(3)}
                                >
                                    Continue
                                    <i className="fas fa-arrow-right"></i>
                                </button>

                            </div>

                        </div>

                        {/* STEP 3 */}
                        <div className={`form-step ${currentStep === 3 ? 'active-step' : ''}`}>

                            <div className="form-group">

                                <label>Password</label>

                                <div className="input-wrapper">

                                    <i className="fas fa-lock input-icon"></i>

                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        id="password"
                                        value={formData.password}
                                        onChange={handlePasswordChange}
                                        className={errors.password ? 'error' : ''}
                                    />

                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => togglePasswordVisibility('password')}
                                    >
                                        <i className={`far fa-eye${showPassword ? '-slash' : ''}`}></i>
                                    </button>

                                </div>

                                {errors.password &&
                                    <span className="error-text">
                                        {errors.password}
                                    </span>
                                }

                            </div>

                            <div className="form-group">

                                <label>Confirm password</label>

                                <div className="input-wrapper">

                                    <i className="fas fa-lock input-icon"></i>

                                    <input
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        id="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        className={errors.confirmPassword ? 'error' : ''}
                                    />

                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => togglePasswordVisibility('confirm')}
                                    >
                                        <i className={`far fa-eye${showConfirmPassword ? '-slash' : ''}`}></i>
                                    </button>

                                </div>

                                {errors.confirmPassword &&
                                    <span className="error-text">
                                        {errors.confirmPassword}
                                    </span>
                                }

                            </div>

                            <div className="terms-group">

                                <div className="terms-checkbox">

                                    <input
                                        type="checkbox"
                                        id="terms"
                                        checked={formData.terms}
                                        onChange={handleChange}
                                    />

                                    <label htmlFor="terms">
                                        I agree to
                                        <a href="/terms"> Terms </a>
                                        and
                                        <a href="/privacy"> Privacy</a>
                                    </label>

                                </div>

                                {errors.terms &&
                                    <span className="error-text">
                                        {errors.terms}
                                    </span>
                                }

                                <div
                                    className="terms-checkbox"
                                    style={{ marginTop: '12px' }}
                                >

                                    <input
                                        type="checkbox"
                                        id="updates"
                                        checked={formData.updates}
                                        onChange={handleChange}
                                    />

                                    <label htmlFor="updates">
                                        Receive updates & market prices
                                    </label>

                                </div>

                            </div>

                            <div className="form-navigation">

                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    onClick={() => prevStep(2)}
                                >
                                    <i className="fas fa-arrow-left"></i>
                                    Back
                                </button>

                                <button
                                    type="submit"
                                    className={`btn btn-primary ${isLoading ? 'loading' : ''}`}
                                    disabled={isLoading}
                                >
                                    {isLoading
                                        ? 'Creating...'
                                        : 'Create account'}
                                </button>

                            </div>

                        </div>

                    </form>

                    <div className="login-link">
                        Already registered?
                        <Link to="/login"> Sign in</Link>
                    </div>

                </div>

            </div>

        </div>
    )
}

export default Register