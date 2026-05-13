import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PrivateHeader from '../components/common/PrivateHeader'
import Footer from '../components/common/PrivateFooter'
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import './SupplyChain.css'

const SupplyChain = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [activeRoute, setActiveRoute] = useState('Delhi to Lucknow')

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
            showToast('Welcome to Supply Chain Dashboard!')
        }, 1000)
    }, [navigate])

    const showToast = (message) => {
        const toastEvent = new CustomEvent('showToast', {
            detail: { message }
        })
        window.dispatchEvent(toastEvent)
    }

    const metrics = [
        { icon: 'fa-truck', value: '156', label: 'Active Shipments', trend: '+12 from yesterday', trendUp: true },
        { icon: 'fa-check-circle', value: '94%', label: 'On-Time Delivery', trend: '+2% this week', trendUp: true },
        { icon: 'fa-clock', value: '2.4d', label: 'Avg Delivery Time', trend: '-0.3d improvement', trendUp: false },
        { icon: 'fa-temperature-low', value: '8', label: 'Cold Chain Shipments', trend: 'Stable', trendUp: null }
    ]

    const shipments = [
        {
            id: 'SHP-2025-001',
            status: 'In Transit',
            statusClass: 'status-in-transit',
            origin: { city: 'Delhi', time: 'Departed 08:00' },
            destination: { city: 'Lucknow', time: 'ETA 18:00' },
            progress: 65,
            distance: '320 km',
            goods: 'Fresh Apples',
            goodsIcon: 'fa-apple-alt',
            weight: '450 kg'
        },
        {
            id: 'SHP-2025-002',
            status: 'In Transit',
            statusClass: 'status-in-transit',
            origin: { city: 'Mumbai', time: 'Departed 06:30' },
            destination: { city: 'Pune', time: 'ETA 14:30' },
            progress: 45,
            distance: '120 km',
            goods: 'Vegetables',
            goodsIcon: 'fa-seedling',
            weight: '850 kg'
        },
        {
            id: 'SHP-2025-003',
            status: 'Delivered',
            statusClass: 'status-delivered',
            origin: { city: 'Bangalore', time: 'Delivered 10:15' },
            destination: { city: 'Mysore', time: 'Completed' },
            progress: 100,
            distance: '140 km',
            goods: 'Rice',
            goodsIcon: 'fa-wheat-alt',
            weight: '1,200 kg'
        }
    ]

    const coldChainShipments = [
        {
            id: 'RV-101',
            shipment: 'SHP-2025-001',
            temp: 4.2,
            tempOptimal: '2-6°C',
            tempStatus: 'good',
            humidity: 85,
            location: '45 km from Lucknow'
        },
        {
            id: 'RV-102',
            shipment: 'SHP-2025-004',
            temp: 7.8,
            tempOptimal: '2-6°C',
            tempStatus: 'warning',
            humidity: 72,
            location: '20 km from Nagpur'
        }
    ]

    const routes = [
        { name: 'Delhi to Lucknow', distance: '520 km', time: '10 hrs', active: true },
        { name: 'Mumbai to Pune', distance: '150 km', time: '3.5 hrs', active: false },
        { name: 'Bangalore to Mysore', distance: '140 km', time: '3 hrs', active: false },
        { name: 'Chennai to Coimbatore', distance: '360 km', time: '7 hrs', active: false }
    ]

    const fleet = [
        { id: 'TR-101', name: 'Truck #TR-101', status: 'available', location: 'Delhi Depot' },
        { id: 'TR-102', name: 'Truck #TR-102', status: 'in-transit', location: 'Enroute to Lucknow' },
        { id: 'RV-101', name: 'Reefer #RV-101', status: 'in-transit', location: 'Enroute to Pune' },
        { id: 'TR-103', name: 'Truck #TR-103', status: 'maintenance', location: 'Service Center' }
    ]

    const qualityMetrics = [
        { icon: 'fa-clipboard-check', title: 'Inspection Pass Rate', desc: 'Last 30 days', score: '98%', label: 'Excellent' },
        { icon: 'fa-temperature-high', title: 'Cold Chain Compliance', desc: 'Temperature maintained', score: '95%', label: 'Good' },
        { icon: 'fa-clock', title: 'On-Time Delivery', desc: 'Last 100 shipments', score: '94%', label: 'Good' }
    ]

    const recentShipments = [
        { id: 'SHP-2025-001', origin: 'Delhi', dest: 'Lucknow', commodity: 'Apples', weight: '450 kg', status: 'in-transit', eta: 'Today, 18:00' },
        { id: 'SHP-2025-002', origin: 'Mumbai', dest: 'Pune', commodity: 'Vegetables', weight: '850 kg', status: 'in-transit', eta: 'Today, 14:30' },
        { id: 'SHP-2025-003', origin: 'Bangalore', dest: 'Mysore', commodity: 'Rice', weight: '1,200 kg', status: 'delivered', eta: 'Delivered' },
        { id: 'SHP-2025-004', origin: 'Nagpur', dest: 'Bhopal', commodity: 'Oranges', weight: '600 kg', status: 'delayed', eta: 'Tomorrow, 10:00' },
        { id: 'SHP-2025-005', origin: 'Chennai', dest: 'Coimbatore', commodity: 'Bananas', weight: '950 kg', status: 'in-transit', eta: 'Tomorrow, 16:00' }
    ]

    const getStatusClass = (status) => {
        switch (status) {
            case 'in-transit': return 'in-transit'
            case 'delivered': return 'delivered'
            case 'delayed': return 'delayed'
            default: return 'in-transit'
        }
    }

    const getFleetStatusClass = (status) => {
        switch (status) {
            case 'available': return 'available'
            case 'in-transit': return 'in-transit'
            case 'maintenance': return 'maintenance'
            default: return 'available'
        }
    }

    const getTempStatusClass = (status) => {
        return status === 'good' ? 'good' : 'warning'
    }

    const userName = user?.name || user?.email?.split('@')[0] || 'Farmer'

    return (
        <>
            <PrivateHeader />
            <main className="supplychain-page">
                {/* Page Header */}
                <section className="page-header">
                    <div className="container">
                        <div className="page-header-container">
                            <div>
                                <h1><i className="fas fa-truck"></i> Supply Chain Support</h1>
                                <p>End-to-end logistics, cold chain management, and real-time tracking</p>
                            </div>
                            <div className="header-stats">
                                <div className="header-stat">
                                    <div className="number">156</div>
                                    <div className="label">Active Shipments</div>
                                </div>
                                <div className="header-stat">
                                    <div className="number">94%</div>
                                    <div className="label">On-Time Rate</div>
                                </div>
                                <div className="header-stat">
                                    <div className="number">2.4d</div>
                                    <div className="label">Avg Delivery</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Live Tracking Banner */}
                <section className="live-tracking">
                    <div className="container">
                        <div className="live-container">
                            <div className="live-info">
                                <div className="live-badge">
                                    <i className="fas fa-circle"></i> LIVE TRACKING
                                </div>
                                <div className="live-stats">
                                    <div className="live-stat">
                                        <span className="value">23</span>
                                        <span className="label">In Transit</span>
                                    </div>
                                    <div className="live-stat">
                                        <span className="value">12</span>
                                        <span className="label">Out for Delivery</span>
                                    </div>
                                    <div className="live-stat">
                                        <span className="value">45</span>
                                        <span className="label">Delivered Today</span>
                                    </div>
                                </div>
                            </div>
                            <div className="live-update">
                                <span className="value">Last Updated: 2 min ago</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Metrics Dashboard */}
                <section className="dashboard-section">
                    <div className="container">
                        <div className="metrics-grid">
                            {metrics.map((metric, index) => (
                                <div key={index} className="metric-card">
                                    <div className="metric-header">
                                        <i className={`fas ${metric.icon}`}></i>
                                    </div>
                                    <div className="metric-value">{metric.value}</div>
                                    <div className="metric-label">{metric.label}</div>
                                    <div className={`metric-trend ${metric.trendUp === true ? 'trend-up' : metric.trendUp === false ? 'trend-down' : ''}`}>
                                        {metric.trendUp === true && <i className="fas fa-arrow-up"></i>}
                                        {metric.trendUp === false && <i className="fas fa-arrow-down"></i>}
                                        {metric.trendUp === null && <i className="fas fa-minus"></i>}
                                        {metric.trend}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Shipment Tracking */}
                        <div className="tracking-section">
                            <div className="section-header">
                                <h2>Live Shipment Tracking</h2>
                                <Link to="#" style={{ color: 'var(--moss)', textDecoration: 'none' }} onClick={(e) => { e.preventDefault(); showToast('Viewing all shipments'); }}>
                                    View All <i className="fas fa-arrow-right"></i>
                                </Link>
                            </div>

                            <div className="tracking-grid">
                                {shipments.map((shipment, index) => (
                                    <div key={index} className="shipment-card">
                                        <div className="shipment-header">
                                            <span className="shipment-id">{shipment.id}</span>
                                            <span className={`shipment-status ${shipment.statusClass}`}>{shipment.status}</span>
                                        </div>

                                        <div className="shipment-route">
                                            <div className="route-point">
                                                <div className="city">{shipment.origin.city}</div>
                                                <div className="time">{shipment.origin.time}</div>
                                            </div>
                                            <div className="route-line"></div>
                                            <div className="route-point">
                                                <div className="city">{shipment.destination.city}</div>
                                                <div className="time">{shipment.destination.time}</div>
                                            </div>
                                        </div>

                                        <div className="shipment-progress">
                                            <div className="progress-bar">
                                                <div className="progress-fill" style={{ width: `${shipment.progress}%` }}></div>
                                            </div>
                                            <div className="progress-stats">
                                                <span>{shipment.progress}% complete</span>
                                                <span>{shipment.distance} traveled</span>
                                            </div>
                                        </div>

                                        <div className="shipment-footer">
                                            <div className="shipment-goods">
                                                <i className={`fas ${shipment.goodsIcon}`}></i>
                                                <span>{shipment.goods}</span>
                                            </div>
                                            <div className="shipment-weight">{shipment.weight}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Cold Chain Monitoring */}
                        <div className="coldchain-section">
                            <div className="section-header">
                                <h2>Cold Chain Monitoring</h2>
                                <Link to="#" style={{ color: 'var(--moss)', textDecoration: 'none' }} onClick={(e) => { e.preventDefault(); showToast('Viewing all cold chain shipments'); }}>
                                    View All <i className="fas fa-arrow-right"></i>
                                </Link>
                            </div>

                            <div className="coldchain-grid">
                                {coldChainShipments.map((item, index) => (
                                    <div key={index} className="coldchain-card">
                                        <div className="coldchain-header">
                                            <h3><i className="fas fa-temperature-low"></i> Reefer Van #{item.id}</h3>
                                            <span className="coldchain-badge">{item.shipment}</span>
                                        </div>
                                        <div className="temp-monitor">
                                            <div>
                                                <div className="temp-value">{item.temp}°C</div>
                                                <div className="temp-range">Optimal: {item.tempOptimal}</div>
                                            </div>
                                            <span className={`temp-status ${getTempStatusClass(item.tempStatus)}`}>
                                                {item.tempStatus === 'good' ? 'Good' : 'Warning'}
                                            </span>
                                        </div>
                                        <div className="humidity-monitor">
                                            <span>Humidity</span>
                                            <span className="humidity-value">{item.humidity}%</span>
                                        </div>
                                        <div className="coldchain-location">
                                            <i className="fas fa-map-marker-alt"></i> Currently: {item.location}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Route Optimization */}
                        <div className="route-section">
                            <div className="section-header">
                                <h2>Route Optimization</h2>
                                <Link to="#" style={{ color: 'var(--moss)', textDecoration: 'none' }} onClick={(e) => { e.preventDefault(); showToast('Viewing all routes'); }}>
                                    View All <i className="fas fa-arrow-right"></i>
                                </Link>
                            </div>

                            <div className="route-grid">
                                {routes.map((route, index) => (
                                    <div
                                        key={index}
                                        className={`route-card ${route.name === activeRoute ? 'active' : ''}`}
                                        onClick={() => {
                                            setActiveRoute(route.name)
                                            showToast(`Selected route: ${route.name}`)
                                        }}
                                    >
                                        <div className="route-icon">
                                            <i className="fas fa-route"></i>
                                        </div>
                                        <h4>{route.name}</h4>
                                        <div className="route-distance">Distance: {route.distance}</div>
                                        <div className="route-time">Est. Time: {route.time}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Fleet Management */}
                        <div className="fleet-section">
                            <div className="section-header">
                                <h2>Fleet Status</h2>
                                <Link to="#" style={{ color: 'var(--moss)', textDecoration: 'none' }} onClick={(e) => { e.preventDefault(); showToast('Managing fleet'); }}>
                                    Manage Fleet <i className="fas fa-arrow-right"></i>
                                </Link>
                            </div>

                            <div className="fleet-grid">
                                {fleet.map((vehicle, index) => (
                                    <div key={index} className="fleet-card">
                                        <div className="fleet-icon">
                                            <i className="fas fa-truck"></i>
                                        </div>
                                        <div className="fleet-info">
                                            <h4>{vehicle.name}</h4>
                                            <div className={`fleet-status ${getFleetStatusClass(vehicle.status)}`}>
                                                {vehicle.status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                                            </div>
                                            <div className="fleet-location">
                                                <i className="fas fa-map-marker-alt"></i> {vehicle.location}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Quality Assurance */}
                        <div className="quality-section">
                            <div className="section-header">
                                <h2>Quality Assurance</h2>
                                <Link to="#" style={{ color: 'var(--moss)', textDecoration: 'none' }} onClick={(e) => { e.preventDefault(); showToast('Viewing reports'); }}>
                                    View Reports <i className="fas fa-arrow-right"></i>
                                </Link>
                            </div>

                            <div className="quality-grid">
                                {qualityMetrics.map((item, index) => (
                                    <div key={index} className="quality-card">
                                        <div className="quality-icon">
                                            <i className={`fas ${item.icon}`}></i>
                                        </div>
                                        <h4>{item.title}</h4>
                                        <p>{item.desc}</p>
                                        <div className="quality-score">{item.score}</div>
                                        <div className="quality-label">{item.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Shipments Table */}
                        <div className="table-section">
                            <div className="section-header">
                                <h2>Recent Shipments</h2>
                                <Link to="#" style={{ color: 'var(--moss)', textDecoration: 'none' }} onClick={(e) => { e.preventDefault(); showToast('Exporting data'); }}>
                                    Export Data <i className="fas fa-download"></i>
                                </Link>
                            </div>

                            <div className="table-responsive">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Shipment ID</th>
                                            <th>Origin</th>
                                            <th>Destination</th>
                                            <th>Commodity</th>
                                            <th>Weight</th>
                                            <th>Status</th>
                                            <th>ETA</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentShipments.map((shipment, index) => (
                                            <tr key={index}>
                                                <td>{shipment.id}</td>
                                                <td>{shipment.origin}</td>
                                                <td>{shipment.dest}</td>
                                                <td>{shipment.commodity}</td>
                                                <td>{shipment.weight}</td>
                                                <td>
                                                    <span className={`table-status ${getStatusClass(shipment.status)}`}>
                                                        {shipment.status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                                                    </span>
                                                </td>
                                                <td>{shipment.eta}</td>
                                                <td>
                                                    <Link
                                                        to="#"
                                                        className="action-link"
                                                        onClick={(e) => {
                                                            e.preventDefault()
                                                            showToast(`Tracking shipment ${shipment.id}`)
                                                        }}
                                                    >
                                                        {shipment.status === 'delivered' ? 'View' : 'Track'}
                                                    </Link>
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

export default SupplyChain