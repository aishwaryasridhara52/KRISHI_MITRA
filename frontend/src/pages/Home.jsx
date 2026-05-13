import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'  // Add this import
import PublicHeader from '../components/common/PublicHeader'
import Footer from '../components/common/Footer'
import HeroCarousel from '../components/home/HeroCarousel'
import Features from '../components/home/Features'
import HowItWorks from '../components/home/HowItWorks'
import Testimonials from '../components/home/Testimonials'
import CTA from '../components/home/CTA'
import ChatBot from '../components/home/ChatBot'
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'

const Home = () => {
    const location = useLocation()  // Add this
    const navigate = useNavigate()  // Add this

    useEffect(() => {
        setTimeout(() => {
            const toastEvent = new CustomEvent('showToast', {
                detail: { message: 'Welcome to Krishi Mitra!' }
            })
            window.dispatchEvent(toastEvent)
        }, 1000)
    }, [])

    // Handle smooth scroll for anchor links
    useEffect(() => {
        const handleAnchorClick = (e) => {
            const target = e.target.closest('a[href^="#"]')
            if (target) {
                e.preventDefault()
                const id = target.getAttribute('href')
                if (id === '#') return
                const element = document.querySelector(id)
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' })
                }
            }
        }

        document.addEventListener('click', handleAnchorClick)
        return () => document.removeEventListener('click', handleAnchorClick)
    }, [])

    // Handle scroll to section when coming from another page
    useEffect(() => {
        if (location.state?.scrollTo) {
            const element = document.querySelector(location.state.scrollTo)
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' })
                }, 100)
            }
            // Clear the state
            navigate(location.pathname, { replace: true, state: {} })
        }
    }, [location, navigate])

    return (
        <>
            <PublicHeader />
            <main>
                <HeroCarousel />
                <Features />
                <HowItWorks />
                <Testimonials />
                <CTA />
            </main>
            <ChatBot />
            <Footer />
            <ScrollToTop />
            <Toast />
        </>
    )
}

export default Home