import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PrivateHeader from '../components/common/PrivateHeader'
import Footer from '../components/common/PrivateFooter'
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import './Weather.css'

const Weather = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [location, setLocation] = useState('Bengaluru, Karnataka')
    const [currentLocation, setCurrentLocation] = useState('Bengaluru, Karnataka')
    const [weatherData, setWeatherData] = useState({
        temp: 32,
        feelsLike: 34,
        condition: 'Sunny',
        humidity: 65,
        windSpeed: 12,
        rainChance: 10,
        pressure: 1013,
        icon: 'fa-sun'
    })

    useEffect(() => {
        // Check if user is logged in
        const userData = JSON.parse(localStorage.getItem('user') || sessionStorage.getItem('user'))
        if (!userData) {
            navigate('/login')
            return
        }
        setUser(userData)

        // Show welcome toast
        setTimeout(() => {
            showToast('Welcome to Weather Forecast!')
        }, 1000)
    }, [navigate])

    const showToast = (message) => {
        const toastEvent = new CustomEvent('showToast', {
            detail: { message }
        })
        window.dispatchEvent(toastEvent)
    }

    const updateWeather = () => {
        if (!location.trim()) return
        
        setLoading(true)
        setTimeout(() => {
            setCurrentLocation(location)
            
            // Global Data Simulation Logic
            const loc = location.toLowerCase()
            let newWeather = { ...weatherData }
            
            if (loc.includes('desert') || loc.includes('dubai') || loc.includes('raj')) {
                newWeather = { temp: 42, condition: 'Clear Sky', humidity: 15, icon: 'fa-sun', rainChance: 0 }
            } else if (loc.includes('london') || loc.includes('uk') || loc.includes('rain')) {
                newWeather = { temp: 15, condition: 'Drizzle', humidity: 85, icon: 'fa-cloud-rain', rainChance: 90 }
            } else if (loc.includes('us') || loc.includes('york') || loc.includes('snow')) {
                newWeather = { temp: 2, condition: 'Snow', humidity: 40, icon: 'fa-snowflake', rainChance: 10 }
            } else {
                newWeather = { 
                    temp: Math.floor(Math.random() * (35 - 18) + 18), 
                    condition: ['Sunny', 'Partly Cloudy', 'Overcast'][Math.floor(Math.random() * 3)],
                    humidity: Math.floor(Math.random() * 80),
                    icon: 'fa-cloud-sun',
                    rainChance: Math.floor(Math.random() * 40)
                }
            }
            
            setWeatherData({ ...weatherData, ...newWeather })
            setLoading(false)
            showToast(`Weather updated for global region: ${location}`)
        }, 1500)
    }

    const [loading, setLoading] = useState(false)

    const hourlyData = [
        { time: '12:00 PM', temp: 32, icon: 'fa-sun', rain: 10 },
        { time: '1:00 PM', temp: 33, icon: 'fa-sun', rain: 5 },
        { time: '2:00 PM', temp: 34, icon: 'fa-sun', rain: 5 },
        { time: '3:00 PM', temp: 33, icon: 'fa-cloud-sun', rain: 15 },
        { time: '4:00 PM', temp: 32, icon: 'fa-cloud-sun', rain: 20 },
        { time: '5:00 PM', temp: 30, icon: 'fa-cloud', rain: 30 },
        { time: '6:00 PM', temp: 28, icon: 'fa-cloud', rain: 40 },
        { time: '7:00 PM', temp: 27, icon: 'fa-cloud-rain', rain: 60 }
    ]

    const dailyData = [
        { day: 'Monday', temp: 32, high: 34, low: 24, icon: 'fa-sun', rain: 10 },
        { day: 'Tuesday', temp: 31, high: 33, low: 23, icon: 'fa-cloud-sun', rain: 20 },
        { day: 'Wednesday', temp: 28, high: 30, low: 22, icon: 'fa-cloud-rain', rain: 70 },
        { day: 'Thursday', temp: 27, high: 29, low: 21, icon: 'fa-cloud-rain', rain: 80 },
        { day: 'Friday', temp: 29, high: 31, low: 22, icon: 'fa-cloud', rain: 40 },
        { day: 'Saturday', temp: 30, high: 32, low: 23, icon: 'fa-cloud-sun', rain: 30 },
        { day: 'Sunday', temp: 33, high: 35, low: 24, icon: 'fa-sun', rain: 10 }
    ]

    const alerts = [
        {
            type: 'warning',
            title: 'Heavy Rainfall Warning',
            description: 'Heavy rainfall expected on Wednesday and Thursday. 70-80% chance of rain.',
            time: 'Issued: Today, 8:00 AM',
            icon: 'fa-cloud-rain'
        },
        {
            type: 'danger',
            title: 'Heatwave Alert',
            description: 'Temperatures may reach 35°C on Sunday. Stay hydrated and protect crops.',
            time: 'Issued: Today, 9:30 AM',
            icon: 'fa-temperature-high'
        },
        {
            type: 'info',
            title: 'Strong Winds',
            description: 'Wind speeds up to 25 km/h expected on Friday. Secure greenhouse covers.',
            time: 'Issued: Today, 10:00 AM',
            icon: 'fa-wind'
        }
    ]

    const impactData = [
        { icon: 'fa-tint', title: 'Irrigation Needed', value: 'Low', desc: 'Rain expected in 2 days' },
        { icon: 'fa-spray-can', title: 'Pesticide Application', value: 'Not Recommended', desc: 'Rain may wash away' },
        { icon: 'fa-seedling', title: 'Planting Conditions', value: 'Good', desc: 'Ideal after Thursday rain' },
        { icon: 'fa-tractor', title: 'Field Work', value: 'Limited', desc: 'Avoid during rain' }
    ]

    const tips = [
        { icon: 'fa-tint', title: 'Water Early', desc: 'Water your crops early morning to reduce evaporation and prevent fungal diseases.' },
        { icon: 'fa-trash-alt', title: 'Reuse Farm Waste', desc: 'Turn crop residues into compost or mulch instead of burning.' },
        { icon: 'fa-bug', title: 'Invite Beneficial Insects', desc: 'Plant marigolds and sunflowers to attract pollinators and pest predators.' }
    ]

    const getAlertClass = (type) => {
        switch (type) {
            case 'warning': return 'warning'
            case 'danger': return 'danger'
            case 'info': return 'info'
            default: return 'info'
        }
    }

    const userName = user?.name || user?.email?.split('@')[0] || 'Farmer'

    return (
        <>
            <PrivateHeader />
            <main className="weather-page">
                {/* Page Header */}
                <section className="page-header">
                    <div className="container">
                        <div className="page-header-container">
                            <div>
                                <h1><i className="fas fa-cloud-sun"></i> Weather Forecast</h1>
                                <p>Hyperlocal weather updates for your farm</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Location Search */}
                <section className="location-section">
                    <div className="container">
                        <div className="search-container">
                            <div className="search-box">
                                <i className="fas fa-search"></i>
                                <input
                                    type="text"
                                    placeholder="Enter village, city, or district..."
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                />
                            </div>
                            <button className="btn-location" onClick={updateWeather} disabled={loading}>
                                {loading ? <i className="fas fa-spinner fa-spin"></i> : <><i className="fas fa-location-dot"></i> Update</>}
                            </button>
                        </div>
                        <div className="current-location">
                            <i className="fas fa-map-pin"></i> Using location: <span>{currentLocation}</span>
                        </div>
                    </div>
                </section>

                {/* Current Weather */}
                <section className="current-weather-section">
                    <div className="container">
                        <div className="current-weather-container">
                            <div className="weather-main">
                                <div className="weather-icon-large">
                                    <i className={`fas ${weatherData.icon}`}></i>
                                </div>
                                <div className="weather-temp">
                                    <h2>{weatherData.temp}°C</h2>
                                    <p>Feels like {weatherData.feelsLike}°C</p>
                                    <span className="weather-desc">{weatherData.condition}</span>
                                </div>
                            </div>

                            <div className="weather-stats">
                                <div className="weather-stat-card">
                                    <i className="fas fa-droplet"></i>
                                    <div className="stat-value">{weatherData.humidity}%</div>
                                    <div className="stat-label">Humidity</div>
                                </div>
                                <div className="weather-stat-card">
                                    <i className="fas fa-wind"></i>
                                    <div className="stat-value">{weatherData.windSpeed} km/h</div>
                                    <div className="stat-label">Wind Speed</div>
                                </div>
                                <div className="weather-stat-card">
                                    <i className="fas fa-umbrella"></i>
                                    <div className="stat-value">{weatherData.rainChance}%</div>
                                    <div className="stat-label">Rain Chance</div>
                                </div>
                                <div className="weather-stat-card">
                                    <i className="fas fa-compress"></i>
                                    <div className="stat-value">{weatherData.pressure} hPa</div>
                                    <div className="stat-label">Pressure</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Hourly Forecast */}
                <section className="hourly-section">
                    <div className="container">
                        <div className="section-header">
                            <h2><i className="fas fa-clock"></i> Hourly Forecast</h2>
                            <span className="badge">Next 8 Hours</span>
                        </div>

                        <div className="hourly-grid">
                            {hourlyData.map((hour, index) => (
                                <div key={index} className="hourly-card">
                                    <div className="hourly-time">{hour.time}</div>
                                    <div className="hourly-icon"><i className={`fas ${hour.icon}`}></i></div>
                                    <div className="hourly-temp">{hour.temp}°C</div>
                                    <div className="hourly-rain">{hour.rain}% rain</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Daily Forecast */}
                <section className="daily-section">
                    <div className="container">
                        <div className="section-header">
                            <h2><i className="fas fa-calendar-week"></i> 7-Day Forecast</h2>
                            <span className="badge">Updated: Today 10:30 AM</span>
                        </div>

                        <div className="daily-grid">
                            {dailyData.map((day, index) => (
                                <div key={index} className="daily-card">
                                    <div className="daily-day">{day.day}</div>
                                    <div className="daily-icon"><i className={`fas ${day.icon}`}></i></div>
                                    <div className="daily-temp">{day.temp}°C</div>
                                    <div className="daily-temp-range">H:{day.high}° L:{day.low}°</div>
                                    <div className="daily-rain">{day.rain}% rain</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Weather Alerts */}
                <section className="alerts-section">
                    <div className="container">
                        <div className="section-header">
                            <h2><i className="fas fa-exclamation-triangle"></i> Weather Alerts</h2>
                            <span className="badge">Active for your region</span>
                        </div>

                        <div className="alerts-grid">
                            {alerts.map((alert, index) => (
                                <div key={index} className={`alert-card ${getAlertClass(alert.type)}`}>
                                    <div className="alert-header">
                                        <h4>⚠️ {alert.title}</h4>
                                        <i className={`fas ${alert.icon}`}></i>
                                    </div>
                                    <p className="alert-desc">{alert.description}</p>
                                    <div className="alert-time">
                                        <i className="fas fa-clock"></i> {alert.time}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Agricultural Impact */}
                <section className="impact-section">
                    <div className="container">
                        <div className="section-header">
                            <h2><i className="fas fa-seedling"></i> Agricultural Impact</h2>
                            <span className="badge">Farming Recommendations</span>
                        </div>

                        <div className="impact-grid">
                            {impactData.map((item, index) => (
                                <div key={index} className="impact-card">
                                    <div className="impact-icon">
                                        <i className={`fas ${item.icon}`}></i>
                                    </div>
                                    <h4>{item.title}</h4>
                                    <div className="impact-value">{item.value}</div>
                                    <div className="impact-desc">{item.desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Farming Tips - Updated with pink cards */}
                <section className="tips-section">
                    <div className="container">
                        <div className="section-header">
                            <h2><i className="fas fa-lightbulb"></i> Weather-Based Farming Tips</h2>
                            <span className="badge">Smart Farming</span>
                        </div>

                        <div className="tips-container">
                            {tips.map((tip, index) => (
                                <div key={index} className="tip-card">
                                    <div className="tip-icon">
                                        <i className={`fas ${tip.icon}`}></i>
                                    </div>
                                    <h4>{tip.title}</h4>
                                    <p>{tip.desc}</p>
                                </div>
                            ))}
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

export default Weather