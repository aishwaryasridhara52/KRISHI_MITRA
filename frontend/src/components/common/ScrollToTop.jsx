import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'  // Add this import
import './ScrollToTop.css'

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false)
    const { pathname } = useLocation()  // Add this

    // Auto scroll to top when route changes
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [pathname])

    // Button visibility on scroll
    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true)
            } else {
                setIsVisible(false)
            }
        }

        window.addEventListener('scroll', toggleVisibility)
        return () => window.removeEventListener('scroll', toggleVisibility)
    }, [])

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    return null // Remove the visual arrow button
}

export default ScrollToTop