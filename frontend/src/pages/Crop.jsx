import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PrivateHeader from '../components/common/PrivateHeader'
import Footer from '../components/common/PrivateFooter'
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import { Chart, registerables } from 'chart.js'
import './Crop.css'

// Register Chart.js components

Chart.register(...registerables)

const Crop = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [selectedFarm, setSelectedFarm] = useState('farm1')
    const [startDate, setStartDate] = useState('2025-01-01')
    const [endDate, setEndDate] = useState('2025-03-15')

    const ndviChartRef = useRef(null)
    const moistureChartRef = useRef(null)
    let ndviChartInstance = useRef(null)
    let moistureChartInstance = useRef(null)

    // Farms data
    const farms = [
        { id: 'farm1', name: 'North Farm', area: '12.5 acres', crop: 'Wheat' },
        { id: 'farm2', name: 'South Farm', area: '8 acres', crop: 'Rice' },
        { id: 'farm3', name: 'East Farm', area: '15 acres', crop: 'Cotton' },
        { id: 'farm4', name: 'West Farm', area: '10 acres', crop: 'Vegetables' }
    ]

    // Crop data table
    const cropData = [
        { field: 'North Field', crop: 'Wheat (HD 2967)', area: '12.5', planting: 'Nov 15, 2024', harvest: 'Apr 10, 2025', ndvi: '0.82', moisture: '72%', status: 'good' },
        { field: 'South Field', crop: 'Rice (Basmati)', area: '8.0', planting: 'Jun 20, 2024', harvest: 'Oct 15, 2024', ndvi: '0.75', moisture: '58%', status: 'warning' },
        { field: 'East Field', crop: 'Cotton', area: '15.0', planting: 'May 10, 2024', harvest: 'Nov 20, 2024', ndvi: '0.85', moisture: '68%', status: 'good' },
        { field: 'West Field', crop: 'Tomatoes', area: '5.0', planting: 'Jan 05, 2025', harvest: 'Apr 25, 2025', ndvi: '0.79', moisture: '65%', status: 'good' },
        { field: 'Central Field', crop: 'Sugarcane', area: '20.0', planting: 'Feb 20, 2024', harvest: 'Jan 30, 2025', ndvi: '0.81', moisture: '70%', status: 'good' },
        { field: 'River Field', crop: 'Potatoes', area: '6.5', planting: 'Oct 10, 2024', harvest: 'Jan 25, 2025', ndvi: '0.68', moisture: '45%', status: 'critical' }
    ]

    // Alerts data
    const alerts = [
        { type: 'warning', title: 'Pest Risk - Aphids', description: 'Aphids detected in North Field (Wheat). Take action within 3 days.', time: '2 hours ago', icon: 'fa-bug' },
        { type: 'danger', title: 'Water Stress', description: 'South Field moisture below 40%. Irrigation recommended.', time: '5 hours ago', icon: 'fa-exclamation-triangle' },
        { type: 'success', title: 'Optimal Growth', description: 'East Field Cotton showing excellent NDVI values (0.85).', time: '1 day ago', icon: 'fa-check-circle' }
    ]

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
            showToast('Welcome to Crop Monitoring!')
        }, 1000)

        // Initialize charts
        initCharts()

        // Cleanup charts on unmount
        return () => {
            if (ndviChartInstance.current) {
                ndviChartInstance.current.destroy()
            }
            if (moistureChartInstance.current) {
                moistureChartInstance.current.destroy()
            }
        }
    }, [navigate])

    const initCharts = () => {
        // NDVI Trend Chart
        if (ndviChartRef.current) {
            // Destroy existing chart if it exists
            if (ndviChartInstance.current) {
                ndviChartInstance.current.destroy()
            }

            ndviChartInstance.current = new Chart(ndviChartRef.current, {
                type: 'line',
                data: {
                    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
                    datasets: [{
                        label: 'NDVI Value',
                        data: [0.65, 0.68, 0.72, 0.75, 0.78, 0.80, 0.82, 0.82],
                        borderColor: '#2f5e3a',
                        backgroundColor: 'rgba(47, 94, 58, 0.05)',
                        borderWidth: 3,
                        pointRadius: 4,
                        pointHoverRadius: 6,
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: {
                            beginAtZero: false,
                            min: 0.6,
                            max: 0.9,
                            grid: { color: '#f0ebe2' },
                            ticks: { color: '#7a5a3a' }
                        },
                        x: {
                            grid: { display: false },
                            ticks: { color: '#7a5a3a' }
                        }
                    }
                }
            })
        }

        // Soil Moisture Chart
        if (moistureChartRef.current) {
            // Destroy existing chart if it exists
            if (moistureChartInstance.current) {
                moistureChartInstance.current.destroy()
            }

            moistureChartInstance.current = new Chart(moistureChartRef.current, {
                type: 'bar',
                data: {
                    labels: ['Zone A', 'Zone B', 'Zone C', 'Zone D', 'Zone E'],
                    datasets: [{
                        label: 'Soil Moisture %',
                        data: [72, 58, 68, 65, 45],
                        backgroundColor: ['#2f5e3a', '#e5a636', '#5f7e5a', '#b5956a', '#d4e6d4'],
                        borderRadius: 8,
                        barPercentage: 0.7
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 100,
                            grid: { color: '#f0ebe2' },
                            ticks: { color: '#7a5a3a' }
                        },
                        x: {
                            grid: { display: false },
                            ticks: { color: '#7a5a3a' }
                        }
                    }
                }
            })
        }
    }

    const showToast = (message) => {
        const toastEvent = new CustomEvent('showToast', {
            detail: { message }
        })
        window.dispatchEvent(toastEvent)
    }

    const handleFarmChange = (e) => {
        setSelectedFarm(e.target.value)
        const farm = farms.find(f => f.id === e.target.value)
        showToast(`Switched to ${farm?.name || 'farm'}`)
    }

    const handleUpdateData = () => {
        showToast('Data updated successfully!')
    }

    const handleViewAllAlerts = (e) => {
        e.preventDefault()
        showToast('Loading all alerts...')
    }

    const handleExportData = (e) => {
        e.preventDefault()
        showToast('Exporting data as CSV...')
    }

    const handleViewDetails = (e, field) => {
        e.preventDefault()
        showToast(`Viewing details for ${field}`)
    }

    const getStatusClass = (status) => {
        switch (status) {
            case 'good': return 'status-good'
            case 'warning': return 'status-warning'
            case 'critical': return 'status-critical'
            default: return 'status-good'
        }
    }

    const getAlertIconClass = (type) => {
        switch (type) {
            case 'warning': return 'fa-exclamation-triangle'
            case 'danger': return 'fa-exclamation-circle'
            case 'success': return 'fa-check-circle'
            default: return 'fa-info-circle'
        }
    }

    const userName = user?.name || user?.email?.split('@')[0] || 'Farmer'

    return (
        <>
            <PrivateHeader />
            <main className="crop-page">
                {/* Page Header */}
                <section className="page-header">
                    <div className="container">
                        <div className="page-header-container">
                            <div>
                                <h1><i className="fas fa-satellite"></i> Smart Crop Monitoring</h1>
                                <p>Real-time insights for healthier crops and better yields</p>
                            </div>
                            <div className="header-stats">
                                <div className="header-stat">
                                    <div className="number">4</div>
                                    <div className="label">Active Farms</div>
                                </div>
                                <div className="header-stat">
                                    <div className="number">12</div>
                                    <div className="label">Crops</div>
                                </div>
                                <div className="header-stat">
                                    <div className="number">8.2</div>
                                    <div className="label">Avg NDVI</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Farm Selector */}
                <section className="farm-selector">
                    <div className="container">
                        <div className="selector-container">
                            <div className="farm-dropdown">
                                <select value={selectedFarm} onChange={handleFarmChange}>
                                    {farms.map(farm => (
                                        <option key={farm.id} value={farm.id}>
                                            {farm.name} · {farm.area} · {farm.crop}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="date-range">
                                <input
                                    type="date"
                                    className="date-input"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                />
                                <span>to</span>
                                <input
                                    type="date"
                                    className="date-input"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                />
                            </div>
                            <button className="btn-primary" onClick={handleUpdateData}>
                                Update Data
                            </button>
                        </div>
                    </div>
                </section>

                {/* Dashboard Grid */}
                <section className="dashboard-section">
                    <div className="container">
                        {/* Metrics Cards */}
                        <div className="dashboard-grid">
                            <div className="metric-card">
                                <div className="metric-header">
                                    <i className="fas fa-leaf"></i>
                                    <span>NDVI</span>
                                </div>
                                <div className="metric-value">0.82</div>
                                <div className="metric-label">Vegetation Health</div>
                                <div className="metric-trend trend-up">
                                    <i className="fas fa-arrow-up"></i> +5.2% from last week
                                </div>
                                <div className="metric-progress">
                                    <div className="progress-fill" style={{ width: '82%' }}></div>
                                </div>
                            </div>

                            <div className="metric-card">
                                <div className="metric-header">
                                    <i className="fas fa-droplet"></i>
                                    <span>MOISTURE</span>
                                </div>
                                <div className="metric-value">72%</div>
                                <div className="metric-label">Soil Moisture</div>
                                <div className="metric-trend trend-down">
                                    <i className="fas fa-arrow-down"></i> -3% from optimal
                                </div>
                                <div className="metric-progress">
                                    <div className="progress-fill" style={{ width: '72%' }}></div>
                                </div>
                            </div>

                            <div className="metric-card">
                                <div className="metric-header">
                                    <i className="fas fa-temperature-high"></i>
                                    <span>TEMPERATURE</span>
                                </div>
                                <div className="metric-value">24°C</div>
                                <div className="metric-label">Average Temperature</div>
                                <div className="metric-trend">
                                    <i className="fas fa-minus"></i> Within optimal range
                                </div>
                                <div className="metric-progress">
                                    <div className="progress-fill" style={{ width: '60%' }}></div>
                                </div>
                            </div>

                            <div className="metric-card">
                                <div className="metric-header">
                                    <i className="fas fa-cloud-rain"></i>
                                    <span>RAINFALL</span>
                                </div>
                                <div className="metric-value">45mm</div>
                                <div className="metric-label">This Month</div>
                                <div className="metric-trend trend-up">
                                    <i className="fas fa-arrow-up"></i> 12mm above average
                                </div>
                                <div className="metric-progress">
                                    <div className="progress-fill" style={{ width: '75%' }}></div>
                                </div>
                            </div>
                        </div>

                        {/* Charts Row */}
                        <div className="charts-row">
                            <div className="chart-card">
                                <div className="chart-header">
                                    <h3><i className="fas fa-chart-line"></i> NDVI Trend (Last 30 Days)</h3>
                                    <span className="chart-badge">Vegetation Index</span>
                                </div>
                                <div className="chart-container">
                                    <canvas ref={ndviChartRef} id="ndviChart"></canvas>
                                </div>
                            </div>

                            <div className="chart-card">
                                <div className="chart-header">
                                    <h3><i className="fas fa-tint"></i> Soil Moisture by Zone</h3>
                                    <span className="chart-badge">Current</span>
                                </div>
                                <div className="chart-container">
                                    <canvas ref={moistureChartRef} id="moistureChart"></canvas>
                                </div>
                            </div>
                        </div>

                        {/* Crop Health Alerts */}
                        <div className="alerts-section">
                            <div className="section-title">
                                <h2>Crop Health Alerts</h2>
                                <a href="#" onClick={handleViewAllAlerts}>View All <i className="fas fa-arrow-right"></i></a>
                            </div>

                            <div className="alerts-grid">
                                {alerts.map((alert, index) => (
                                    <div key={index} className={`alert-card ${alert.type}`}>
                                        <div className="alert-header">
                                            <h4>⚠️ {alert.title}</h4>
                                            <i className={`fas ${alert.icon}`}></i>
                                        </div>
                                        <p className="alert-desc">{alert.description}</p>
                                        <div className="alert-time">
                                            <i className="fas fa-clock"></i> {alert.time}
                                        </div>
                                        <a href="#" className="alert-action" onClick={(e) => {
                                            e.preventDefault()
                                            showToast(`Viewing details for ${alert.title}`)
                                        }}>View Details →</a>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Crop Status Table */}
                        <div className="crop-table-section">
                            <div className="section-title">
                                <h2>Field-wise Crop Status</h2>
                                <a href="#" onClick={handleExportData}>Export Data <i className="fas fa-download"></i></a>
                            </div>

                            <div className="table-responsive">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Field</th>
                                            <th>Crop</th>
                                            <th>Area (acres)</th>
                                            <th>Planting Date</th>
                                            <th>Expected Harvest</th>
                                            <th>NDVI</th>
                                            <th>Soil Moisture</th>
                                            <th>Status</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cropData.map((row, index) => (
                                            <tr key={index}>
                                                <td>{row.field}</td>
                                                <td>{row.crop}</td>
                                                <td>{row.area}</td>
                                                <td>{row.planting}</td>
                                                <td>{row.harvest}</td>
                                                <td>{row.ndvi}</td>
                                                <td>{row.moisture}</td>
                                                <td>
                                                    <span className={`status-badge ${getStatusClass(row.status)}`}>
                                                        {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
                                                    </span>
                                                </td>
                                                <td>
                                                    <a
                                                        href="#"
                                                        className="action-link"
                                                        onClick={(e) => handleViewDetails(e, row.field)}
                                                    >
                                                        View
                                                    </a>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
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

export default Crop