import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PrivateHeader from '../components/common/PrivateHeader'
import Footer from '../components/common/Footer'
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import './Checkout.css'

const Checkout = () => {
    const navigate = useNavigate()
    const [marketplaceCart, setMarketplaceCart] = useState([])
    const [equipmentCart, setEquipmentCart] = useState([])
    const [loading, setLoading] = useState(false)
    const [orderSuccess, setOrderSuccess] = useState(false)

    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        paymentMethod: 'cod'
    })

    useEffect(() => {
        const mCart = JSON.parse(localStorage.getItem('marketplaceCart') || '[]')
        const eCart = JSON.parse(localStorage.getItem('equipmentCart') || '[]')
        setMarketplaceCart(mCart)
        setEquipmentCart(eCart)

        // Redirect if both carts are empty
        if (mCart.length === 0 && eCart.length === 0) {
            // navigate('/marketplace')
        }
    }, [])

    const calculateTotal = () => {
        const mTotal = marketplaceCart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0)
        const eTotal = equipmentCart.reduce((sum, item) => sum + item.price, 0)
        return mTotal + eTotal
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)

        // Simulate API call
        setTimeout(() => {
            setLoading(false)
            setOrderSuccess(true)
            localStorage.setItem('marketplaceCart', '[]')
            localStorage.setItem('equipmentCart', '[]')
            
            // Dispatch event to update headers/widgets if any
            window.dispatchEvent(new Event('storage'))
        }, 2500)
    }

    if (orderSuccess) {
        return (
            <div className="checkout-page success">
                <PrivateHeader />
                <div className="success-container">
                    <div className="success-card">
                        <div className="success-icon">
                            <i className="fas fa-check-circle"></i>
                        </div>
                        <h1>Order Placed Successfully!</h1>
                        <p>Thank you for shopping with Krishi Mitra. Your order #KM-{Math.floor(100000 + Math.random() * 900000)} has been received.</p>
                        <div className="success-actions">
                            <button className="btn-primary" onClick={() => navigate('/main')}>Back to Dashboard</button>
                            <button className="btn-secondary" onClick={() => navigate('/marketplace')}>Continue Shopping</button>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        )
    }

    return (
        <div className="checkout-page">
            <PrivateHeader />
            <main className="checkout-main">
                <div className="container">
                    <div className="checkout-grid">
                        {/* Form Section */}
                        <div className="checkout-form-section">
                            <div className="section-card">
                                <h2><i className="fas fa-shipping-fast"></i> Delivery Information</h2>
                                <form onSubmit={handleSubmit}>
                                    <div className="form-group">
                                        <label>Full Name</label>
                                        <input 
                                            type="text" 
                                            name="fullName" 
                                            required 
                                            placeholder="Enter your full name"
                                            value={formData.fullName}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Phone Number</label>
                                            <input 
                                                type="tel" 
                                                name="phone" 
                                                required 
                                                placeholder="10-digit number"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>ZIP Code</label>
                                            <input 
                                                type="text" 
                                                name="zipCode" 
                                                required 
                                                placeholder="6-digit PIN"
                                                value={formData.zipCode}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label>Full Address</label>
                                        <textarea 
                                            name="address" 
                                            required 
                                            placeholder="House No, Street, Landmark"
                                            value={formData.address}
                                            onChange={handleInputChange}
                                        ></textarea>
                                    </div>
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>City</label>
                                            <input 
                                                type="text" 
                                                name="city" 
                                                required 
                                                value={formData.city}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>State</label>
                                            <input 
                                                type="text" 
                                                name="state" 
                                                required 
                                                value={formData.state}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>

                                    <div className="payment-section">
                                        <h3>Payment Method</h3>
                                        <div className="payment-options">
                                            <label className={`payment-option ${formData.paymentMethod === 'cod' ? 'active' : ''}`}>
                                                <input 
                                                    type="radio" 
                                                    name="paymentMethod" 
                                                    value="cod"
                                                    checked={formData.paymentMethod === 'cod'}
                                                    onChange={handleInputChange}
                                                />
                                                <i className="fas fa-hand-holding-usd"></i>
                                                <span>Cash on Delivery</span>
                                            </label>
                                            <label className={`payment-option ${formData.paymentMethod === 'upi' ? 'active' : ''}`}>
                                                <input 
                                                    type="radio" 
                                                    name="paymentMethod" 
                                                    value="upi"
                                                    checked={formData.paymentMethod === 'upi'}
                                                    onChange={handleInputChange}
                                                />
                                                <i className="fas fa-mobile-alt"></i>
                                                <span>UPI / PhonePe</span>
                                            </label>
                                        </div>
                                    </div>

                                    <button type="submit" className="place-order-btn" disabled={loading}>
                                        {loading ? <i className="fas fa-spinner fa-spin"></i> : 'Confirm & Place Order'}
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Summary Section */}
                        <div className="checkout-summary-section">
                            <div className="summary-card">
                                <h3>Order Summary</h3>
                                <div className="summary-items">
                                    {marketplaceCart.map((item, idx) => (
                                        <div key={`m-${idx}`} className="summary-item">
                                            <div className="item-info">
                                                <span className="item-name">{item.name}</span>
                                                <span className="item-qty">x{item.quantity || 1}</span>
                                            </div>
                                            <span className="item-price">₹{(item.price * (item.quantity || 1)).toLocaleString()}</span>
                                        </div>
                                    ))}
                                    {equipmentCart.map((item, idx) => (
                                        <div key={`e-${idx}`} className="summary-item">
                                            <div className="item-info">
                                                <span className="item-name">{item.name}</span>
                                                <span className="item-tag">{item.cartAction}</span>
                                            </div>
                                            <span className="item-price">₹{item.price.toLocaleString()}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="summary-divider"></div>
                                <div className="summary-row">
                                    <span>Subtotal</span>
                                    <span>₹{calculateTotal().toLocaleString()}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Delivery Fee</span>
                                    <span className="free">FREE</span>
                                </div>
                                <div className="summary-row total">
                                    <span>Total Payable</span>
                                    <span>₹{calculateTotal().toLocaleString()}</span>
                                </div>
                                <div className="secure-badge">
                                    <i className="fas fa-shield-alt"></i>
                                    <span>Secure 256-bit SSL Encrypted Payment</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
            <ScrollToTop />
            <Toast />
        </div>
    )
}

export default Checkout
