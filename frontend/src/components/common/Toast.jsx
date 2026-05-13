import React, { useState, useEffect } from 'react'
import './Toast.css'

const Toast = () => {
    const [isVisible, setIsVisible] = useState(false)
    const [message, setMessage] = useState('')

    useEffect(() => {
        const handleShowToast = (event) => {
            setMessage(event.detail.message)
            setIsVisible(true)
            setTimeout(() => {
                setIsVisible(false)
            }, 3000)
        }

        window.addEventListener('showToast', handleShowToast)
        return () => window.removeEventListener('showToast', handleShowToast)
    }, [])

    return (
        <div className={`toast-message ${isVisible ? 'show' : ''}`}>
            <i className="fas fa-leaf"></i>
            <span>{message}</span>
        </div>
    )
}

export default Toast