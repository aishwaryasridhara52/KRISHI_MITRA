import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PrivateHeader from '../components/common/PrivateHeader'
import PrivateFooter from '../components/common/PrivateFooter'
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import './Equipments.css'
import mahindra from '../assets/images/mahindra-475-di.png'
import combineharvester from '../assets/images/combine-harvester.png'
import johndeere from '../assets/images/johndeere5310.png'
import powertiller from '../assets/images/power-tiller-15hp.png'
import kirloskar from '../assets/images/kirloskar-10hp-pump.png'
import powersprayer from '../assets/images/power-sprayer-16L.png'
import swaraj from '../assets/images/swaraj-735-fe.png'
import rotavator from '../assets/images/rotavator.png'
import premiumtoolkit from '../assets/images/premiumtoolkit.png'
import newholland from '../assets/images/newholland.png'
import minitractor25hp from '../assets/images/mini-tractor-25hp.png'
import fruitharvestermachine from '../assets/images/fruitharvestermachine.png'
import electricfencingkit from '../assets/images/electricfencingkit.png'
import submersiblepump from '../assets/images/submersiblepump.png'
import knapsacksprayer from '../assets/images/knapsacksprayer20l.png'
import paddytransplanter from '../assets/images/paddytransplanter.png'
import masseyferguson from '../assets/images/masseyferguson241.png'
import discplough from '../assets/images/discplough.png'
const Equipments = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [currentCategory, setCurrentCategory] = useState('all')
    const [currentType, setCurrentType] = useState('all')
    const [currentLocation, setCurrentLocation] = useState('all')
    const [searchTerm, setSearchTerm] = useState('')
    const [currentSort, setCurrentSort] = useState('popular')
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('equipmentCart')
        return savedCart ? JSON.parse(savedCart) : []
    })
    const [cartOpen, setCartOpen] = useState(false)
    const [wishlist, setWishlist] = useState(() => {
        const saved = localStorage.getItem('equipmentWishlist')
        return saved ? JSON.parse(saved) : []
    })
    const [wishlistOpen, setWishlistOpen] = useState(false)
    const [currentPage, setCurrentPage] = useState(1)
    const [selectedItem, setSelectedItem] = useState(null)
    const [showContactModal, setShowContactModal] = useState(false)
    const itemsPerPage = 6

    // Equipment data - EXPANDED with more items (18 items for 3 pages)
    const equipmentList = [
        // Page 1 items
        {
            id: 1,
            name: 'Mahindra 475 DI',
            category: 'tractors',
            type: 'rent',
            location: 'punjab',
            locationName: 'Ludhiana, Punjab',
            price: 1500,
            priceType: 'acre',
            seller: 'Gurpreet Singh',
            specs: [
                { icon: 'fa-horse-head', label: '45 HP' },
                { icon: 'fa-calendar', label: '2022' },
                { icon: 'fa-tachometer-alt', label: '850 hrs' }
            ],
            distance: '15 km away',
            image: mahindra,
            badge: 'rental',
            rating: 4.8
        },
        {
            id: 2,
            name: 'John Deere 5310',
            category: 'tractors',
            type: 'sale',
            location: 'haryana',
            locationName: 'Karnal, Haryana',
            price: 450000,
            priceType: 'sale',
            seller: 'Harish Kumar',
            specs: [
                { icon: 'fa-horse-head', label: '50 HP' },
                { icon: 'fa-calendar', label: '2023' },
                { icon: 'fa-tachometer-alt', label: '320 hrs' }
            ],
            distance: '25 km away',
            image: johndeere,
            badge: 'sale',
            rating: 4.9
        },
        {
            id: 3,
            name: 'Combine Harvester',
            category: 'harvesters',
            type: 'rent',
            location: 'up',
            locationName: 'Meerut, UP',
            price: 2500,
            priceType: 'acre',
            seller: 'Ramesh Yadav',
            specs: [
                { icon: 'fa-cut', label: '14 ft' },
                { icon: 'fa-calendar', label: '2021' },
                { icon: 'fa-tachometer-alt', label: '1200 hrs' }
            ],
            distance: '30 km away',
            image: combineharvester,
            badge: 'rental',
            rating: 4.7
        },
        {
            id: 4,
            name: 'Power Tiller 15HP',
            category: 'tillers',
            type: 'rent',
            location: 'karnataka',
            locationName: 'Mysore, Karnataka',
            price: 800,
            priceType: 'acre',
            seller: 'Kumar Farms',
            specs: [
                { icon: 'fa-horse-head', label: '15 HP' },
                { icon: 'fa-calendar', label: '2023' },
                { icon: 'fa-tachometer-alt', label: '450 hrs' }
            ],
            distance: '12 km away',
            image: powertiller,
            badge: 'rental',
            rating: 4.9
        },
        {
            id: 5,
            name: 'Kirloskar 10HP Pump',
            category: 'pumps',
            type: 'sale',
            location: 'maharashtra',
            locationName: 'Satara, Maharashtra',
            price: 15000,
            priceType: 'sale',
            seller: 'Patil Agro',
            specs: [
                { icon: 'fa-horse-head', label: '10 HP' },
                { icon: 'fa-water', label: '5 stage' },
                { icon: 'fa-calendar', label: '2023' }
            ],
            distance: '40 km away',
            image: kirloskar,
            badge: 'sale',
            rating: 4.8
        },
        {
            id: 6,
            name: 'Power Sprayer 16L',
            category: 'sprayers',
            type: 'rent',
            location: 'gujarat',
            locationName: 'Anand, Gujarat',
            price: 300,
            priceType: 'acre',
            seller: 'Patel Brothers',
            specs: [
                { icon: 'fa-tank', label: '16L' },
                { icon: 'fa-battery', label: 'Battery' },
                { icon: 'fa-calendar', label: '2024' }
            ],
            distance: '8 km away',
            image: powersprayer,
            badge: 'rental',
            rating: 4.7
        },
        // Page 2 items
        {
            id: 7,
            name: 'Swaraj 735 FE',
            category: 'tractors',
            type: 'rent',
            location: 'punjab',
            locationName: 'Amritsar, Punjab',
            price: 2000,
            priceType: 'acre',
            seller: 'Singh Farms',
            specs: [
                { icon: 'fa-horse-head', label: '42 HP' },
                { icon: 'fa-calendar', label: '2022' },
                { icon: 'fa-tachometer-alt', label: '650 hrs' }
            ],
            distance: '20 km away',
            image: swaraj,
            badge: 'rental',
            rating: 4.8
        },
        {
            id: 8,
            name: 'Rotavator 6 ft',
            category: 'tillers',
            type: 'rent',
            location: 'haryana',
            locationName: 'Hisar, Haryana',
            price: 700,
            priceType: 'day',
            seller: 'Green Fields',
            specs: [
                { icon: 'fa-ruler', label: '6 ft' },
                { icon: 'fa-gear', label: 'Heavy duty' },
                { icon: 'fa-calendar', label: '2023' }
            ],
            distance: '18 km away',
            image: rotavator,
            badge: 'rental',
            rating: 4.7
        },
        {
            id: 9,
            name: 'Premium Tool Set (12 pcs)',
            category: 'tools',
            type: 'sale',
            location: 'up',
            locationName: 'Lucknow, UP',
            price: 3500,
            priceType: 'sale',
            seller: 'Agri Tools',
            specs: [
                { icon: 'fa-tools', label: '12 pieces' },
                { icon: 'fa-star', label: 'Premium' }
            ],
            distance: '10 km away',
            image: premiumtoolkit,
            badge: 'sale',
            rating: 4.6
        },
        {
            id: 10,
            name: 'New Holland 3630',
            category: 'tractors',
            type: 'sale',
            location: 'punjab',
            locationName: 'Jalandhar, Punjab',
            price: 550000,
            priceType: 'sale',
            seller: 'Brar Farms',
            specs: [
                { icon: 'fa-horse-head', label: '55 HP' },
                { icon: 'fa-calendar', label: '2023' },
                { icon: 'fa-tachometer-alt', label: '200 hrs' }
            ],
            distance: '35 km away',
            image: newholland,
            badge: 'sale',
            rating: 4.9
        },
        {
            id: 11,
            name: 'Submersible Pump 15HP',
            category: 'pumps',
            type: 'sale',
            location: 'maharashtra',
            locationName: 'Pune, Maharashtra',
            price: 25000,
            priceType: 'sale',
            seller: 'Water Solutions',
            specs: [
                { icon: 'fa-horse-head', label: '15 HP' },
                { icon: 'fa-water', label: 'Submersible' }
            ],
            distance: '45 km away',
            image: submersiblepump,
            badge: 'sale',
            rating: 4.7
        },
        {
            id: 12,
            name: 'Massey Ferguson 241',
            category: 'tractors',
            type: 'rent',
            location: 'haryana',
            locationName: 'Rohtak, Haryana',
            price: 1800,
            priceType: 'day',
            seller: 'Yadav Agri',
            specs: [
                { icon: 'fa-horse-head', label: '40 HP' },
                { icon: 'fa-calendar', label: '2021' }
            ],
            distance: '28 km away',
            image: masseyferguson,
            badge: 'rental',
            rating: 4.6
        },
        // Page 3 items
        {
            id: 13,
            name: 'Fruit Harvester Machine',
            category: 'harvesters',
            type: 'rent',
            location: 'karnataka',
            locationName: 'Bangalore Rural',
            price: 3000,
            priceType: 'day',
            seller: 'Tech Farms',
            specs: [
                { icon: 'fa-cut', label: 'Automatic' },
                { icon: 'fa-calendar', label: '2023' }
            ],
            distance: '22 km away',
            image: fruitharvestermachine,
            badge: 'rental',
            rating: 4.8
        },
        {
            id: 14,
            name: 'Disc Plough 3 Furrow',
            category: 'tillers',
            type: 'sale',
            location: 'punjab',
            locationName: 'Patiala, Punjab',
            price: 8500,
            priceType: 'sale',
            seller: 'Farm Tools Co.',
            specs: [
                { icon: 'fa-gear', label: '3 furrow' },
                { icon: 'fa-star', label: 'Heavy duty' }
            ],
            distance: '14 km away',
            image: discplough,
            badge: 'sale',
            rating: 4.5
        },
        {
            id: 15,
            name: 'Knapsack Sprayer 20L',
            category: 'sprayers',
            type: 'rent',
            location: 'up',
            locationName: 'Agra, UP',
            price: 200,
            priceType: 'day',
            seller: 'Agri Solutions',
            specs: [
                { icon: 'fa-tank', label: '20L' },
                { icon: 'fa-calendar', label: '2024' }
            ],
            distance: '9 km away',
            image: knapsacksprayer,
            badge: 'rental',
            rating: 4.7
        },
        {
            id: 16,
            name: 'Electric Fencing Kit',
            category: 'tools',
            type: 'sale',
            location: 'gujarat',
            locationName: 'Vadodara, Gujarat',
            price: 12000,
            priceType: 'sale',
            seller: 'Safety Tools',
            specs: [
                { icon: 'fa-tools', label: 'Complete kit' },
                { icon: 'fa-bolt', label: 'Solar ready' }
            ],
            distance: '32 km away',
            image: electricfencingkit,
            badge: 'sale',
            rating: 4.8
        },
        {
            id: 17,
            name: 'Mini Tractor 25HP',
            category: 'tractors',
            type: 'rent',
            location: 'karnataka',
            locationName: 'Hubli, Karnataka',
            price: 1200,
            priceType: 'day',
            seller: 'Small Farms',
            specs: [
                { icon: 'fa-horse-head', label: '25 HP' },
                { icon: 'fa-calendar', label: '2023' }
            ],
            distance: '16 km away',
            image: minitractor25hp,
            badge: 'rental',
            rating: 4.9
        },
        {
            id: 18,
            name: 'Paddy Transplanter',
            category: 'harvesters',
            type: 'rent',
            location: 'punjab',
            locationName: 'Bhatinda, Punjab',
            price: 2200,
            priceType: 'day',
            seller: 'Paddy Experts',
            specs: [
                { icon: 'fa-seedling', label: '8 row' },
                { icon: 'fa-calendar', label: '2022' }
            ],
            distance: '25 km away',
            image: paddytransplanter,
            badge: 'rental',
            rating: 4.7
        }
    ]

    // Calculate REAL counts for categories (dynamically from equipmentList)
    const getCategoryCount = (categoryId) => {
        if (categoryId === 'all') return equipmentList.length
        return equipmentList.filter(item => item.category === categoryId).length
    }

    // Categories with REAL counts
    const categories = [
        { id: 'all', name: 'All Equipment', icon: 'fa-tractor', count: getCategoryCount('all') },
        { id: 'tractors', name: 'Tractors', icon: 'fa-tractor', count: getCategoryCount('tractors') },
        { id: 'harvesters', name: 'Harvesters', icon: 'fa-fan', count: getCategoryCount('harvesters') },
        { id: 'tillers', name: 'Tillers', icon: 'fa-gear', count: getCategoryCount('tillers') },
        { id: 'pumps', name: 'Pumps', icon: 'fa-water', count: getCategoryCount('pumps') },
        { id: 'sprayers', name: 'Sprayers', icon: 'fa-spray-can', count: getCategoryCount('sprayers') },
        { id: 'tools', name: 'Hand Tools', icon: 'fa-tools', count: getCategoryCount('tools') }
    ]

    // Top sellers
    const sellers = [
        { name: 'Gurpreet Singh', location: 'Ludhiana, Punjab', equipment: 12, rating: 4.9, image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop' },
        { name: 'Patil Agro', location: 'Satara, Maharashtra', equipment: 8, rating: 4.8, image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974&auto=format&fit=crop' },
        { name: 'Kumar Farms', location: 'Mysore, Karnataka', equipment: 15, rating: 4.9, image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1974&auto=format&fit=crop' },
        { name: 'Patel Brothers', location: 'Anand, Gujarat', equipment: 10, rating: 4.7, image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop' }
    ]

    // Rental tips
    const tips = [
        { icon: 'fa-clipboard-check', title: 'Inspect Before Renting', desc: 'Always check the equipment condition, service history, and test run before renting.' },
        { icon: 'fa-file-contract', title: 'Clear Rental Agreement', desc: 'Get written agreement covering duration, charges, maintenance, and damages.' },
        { icon: 'fa-calendar-alt', title: 'Book in Advance', desc: 'During peak seasons (harvest time), book equipment at least 2-3 weeks ahead.' }
    ]

    useEffect(() => {
        // Check if user is logged in
        const userData = JSON.parse(localStorage.getItem('user') || sessionStorage.getItem('user'))
        if (!userData) {
            navigate('/login')
            return
        }
        setUser(userData)

        // Load wishlist from localStorage
        const savedWishlist = JSON.parse(localStorage.getItem('equipmentWishlist') || '[]')
        setWishlist(savedWishlist)

        // Show welcome toast
        setTimeout(() => {
            showToast('Welcome to Farm Equipment!')
        }, 1000)
    }, [navigate])

    const showToast = (message) => {
        const toastEvent = new CustomEvent('showToast', {
            detail: { message }
        })
        window.dispatchEvent(toastEvent)
    }

    // Filter and sort logic
    const filteredEquipment = equipmentList.filter(item => {
        const categoryMatch = currentCategory === 'all' || item.category === currentCategory
        const typeMatch = currentType === 'all' || item.type === currentType
        const locationMatch = currentLocation === 'all' || item.location === currentLocation
        const searchMatch = searchTerm === '' ||
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.seller.toLowerCase().includes(searchTerm.toLowerCase())

        return categoryMatch && typeMatch && locationMatch && searchMatch
    })

    // Sort filtered items
    const sortedEquipment = [...filteredEquipment].sort((a, b) => {
        if (currentSort === 'popular') return b.rating - a.rating
        if (currentSort === 'price-low') return a.price - b.price
        if (currentSort === 'price-high') return b.price - a.price
        if (currentSort === 'newest') return b.id - a.id
        return 0
    })

    // Pagination
    const totalPages = Math.ceil(sortedEquipment.length / itemsPerPage)
    const startIndex = (currentPage - 1) * itemsPerPage
    const paginatedEquipment = sortedEquipment.slice(startIndex, startIndex + itemsPerPage)

    const visibleCount = filteredEquipment.length
    const totalCount = equipmentList.length

    const handleCategoryClick = (categoryId) => {
        setCurrentCategory(categoryId)
        setCurrentPage(1)
        document.getElementById('categoryFilter').value = categoryId
    }

    const handleFilterChange = () => {
        const category = document.getElementById('categoryFilter').value
        const type = document.getElementById('typeFilter').value
        const location = document.getElementById('locationFilter').value
        const search = document.getElementById('searchInput').value

        setCurrentCategory(category)
        setCurrentType(type)
        setCurrentLocation(location)
        setSearchTerm(search)
        setCurrentPage(1)
    }

    const handleSortClick = (sortType) => {
        setCurrentSort(sortType)
        setCurrentPage(1)
        showToast(`Sorted by ${sortType}`)
    }

    const handlePageChange = (page) => {
        setCurrentPage(page)
        window.scrollTo({ top: 400, behavior: 'smooth' })
    }

    const addToCart = (item, action) => {
        const newItem = { ...item, cartAction: action }
        setCartItems([...cartItems, newItem])
        setCartOpen(true)
        showToast(`${item.name} added to cart!`)
    }

    useEffect(() => {
        localStorage.setItem('equipmentCart', JSON.stringify(cartItems))
    }, [cartItems])

    const removeFromCart = (index) => {
        const newItems = [...cartItems]
        newItems.splice(index, 1)
        setCartItems(newItems)
    }

    const toggleWishlist = (item) => {
        const isExist = wishlist.some(i => i.id === item.id)
        let newWishlist
        if (isExist) {
            newWishlist = wishlist.filter(i => i.id !== item.id)
            showToast(`${item.name} removed from wishlist`)
        } else {
            newWishlist = [...wishlist, item]
            showToast(`${item.name} added to wishlist!`)
            setWishlistOpen(true)
            setCartOpen(false)
        }
        setWishlist(newWishlist)
        localStorage.setItem('equipmentWishlist', JSON.stringify(newWishlist))
    }

    const getBadgeClass = (badge) => {
        return badge === 'rental' ? 'rental' : 'sale'
    }

    const getBadgeText = (badge) => {
        return badge === 'rental' ? 'FOR RENT' : 'FOR SALE'
    }

    const getPriceDisplay = (item) => {
        if (item.priceType === 'acre') {
            return <div className="equipment-rent">₹{item.price}/acre</div>
        } else {
            if (item.price >= 100000) {
                return <div className="equipment-price">₹{(item.price / 100000).toFixed(1)}L</div>
            } else if (item.price >= 1000) {
                return <div className="equipment-price">₹{(item.price / 1000).toFixed(1)}K</div>
            } else {
                return <div className="equipment-price">₹{item.price}</div>
            }
        }
    }

    const getButtonText = (item) => {
        if (item.priceType === 'acre') {
            return { text: 'Rent Now', icon: 'fa-calendar-check', action: 'Rent' }
        } else {
            return { text: 'Buy Now', icon: 'fa-shopping-cart', action: 'Buy' }
        }
    }

    const getButtonClass = (item) => {
        return item.priceType === 'day' ? 'btn-rent' : 'btn-rent'
    }

    const cartTotal = cartItems.reduce((total, item) => total + item.price, 0)

    const userName = user?.name || user?.email?.split('@')[0] || 'Farmer'

    // Generate pagination buttons
    const getPaginationButtons = () => {
        const buttons = []
        const maxVisible = 5

        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) {
                buttons.push(i)
            }
        } else {
            buttons.push(1)
            if (currentPage > 3) buttons.push('...')

            let start = Math.max(2, currentPage - 1)
            let end = Math.min(totalPages - 1, currentPage + 1)

            for (let i = start; i <= end; i++) {
                buttons.push(i)
            }

            if (currentPage < totalPages - 2) buttons.push('...')
            buttons.push(totalPages)
        }
        return buttons
    }

    return (
        <>
            <PrivateHeader />
            <main className="equipment-page">
                {/* Page Header */}
                <section className="page-header">
                    <div className="container">
                        <div className="page-header-container">
                            <div>
                                <h1><i className="fas fa-tractor"></i> Farm Equipment</h1>
                                <p>Rent or buy farm machinery, tools, and equipment</p>
                            </div>
                            <div className="header-stats">
                                <div className="header-stat">
                                    <div className="number">{equipmentList.length}+</div>
                                    <div className="label">Equipments</div>
                                </div>
                                <div className="header-stat">
                                    <div className="number">{sellers.length}</div>
                                    <div className="label">Sellers</div>
                                </div>
                                <div className="header-stat">
                                    <div className="number">4.8★</div>
                                    <div className="label">Avg Rating</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Search Section */}
                <section className="search-section">
                    <div className="container">
                        <div className="search-container">
                            <div className="search-box">
                                <i className="fas fa-search"></i>
                                <input
                                    type="text"
                                    id="searchInput"
                                    placeholder="Search equipment, brand, seller..."
                                    onChange={handleFilterChange}
                                />
                            </div>

                            <div className="filter-dropdown">
                                <select id="categoryFilter" onChange={handleFilterChange} defaultValue="all">
                                    <option value="all">All Categories</option>
                                    <option value="tractors">Tractors</option>
                                    <option value="harvesters">Harvesters</option>
                                    <option value="tillers">Tillers & Cultivators</option>
                                    <option value="pumps">Pumps & Motors</option>
                                    <option value="sprayers">Sprayers</option>
                                    <option value="tools">Hand Tools</option>
                                </select>
                            </div>

                            <div className="filter-dropdown">
                                <select id="typeFilter" onChange={handleFilterChange} defaultValue="all">
                                    <option value="all">All Types</option>
                                    <option value="rent">For Rent</option>
                                    <option value="sale">For Sale</option>
                                </select>
                            </div>

                            <div className="filter-dropdown">
                                <select id="locationFilter" onChange={handleFilterChange} defaultValue="all">
                                    <option value="all">All Locations</option>
                                    <option value="punjab">Punjab</option>
                                    <option value="haryana">Haryana</option>
                                    <option value="up">Uttar Pradesh</option>
                                    <option value="maharashtra">Maharashtra</option>
                                    <option value="karnataka">Karnataka</option>
                                    <option value="gujarat">Gujarat</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Categories - REAL COUNTS, WORKING FILTER */}
                <section className="categories-section">
                    <div className="container">
                        <div className="categories-grid">
                            {categories.map(category => (
                                <div
                                    key={category.id}
                                    className={`category-card ${currentCategory === category.id ? 'active' : ''}`}
                                    onClick={() => handleCategoryClick(category.id)}
                                >
                                    <div className="category-icon">
                                        <i className={`fas ${category.icon}`}></i>
                                    </div>
                                    <h4>{category.name}</h4>
                                    <p>{category.count} items</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Equipment Section */}
                <section className="equipment-section">
                    <div className="container">
                        <div className="section-header">
                            <div>
                                <h2>Available Equipment</h2>
                                <span className="results-count">Showing {paginatedEquipment.length} of {visibleCount} equipment (Page {currentPage} of {totalPages || 1})</span>
                            </div>
                            <div className="sort-options">
                                <button
                                    className={`sort-btn ${currentSort === 'popular' ? 'active' : ''}`}
                                    onClick={() => handleSortClick('popular')}
                                >
                                    Popular
                                </button>
                                <button
                                    className={`sort-btn ${currentSort === 'price-low' ? 'active' : ''}`}
                                    onClick={() => handleSortClick('price-low')}
                                >
                                    Price: Low to High
                                </button>
                                <button
                                    className={`sort-btn ${currentSort === 'price-high' ? 'active' : ''}`}
                                    onClick={() => handleSortClick('price-high')}
                                >
                                    Price: High to Low
                                </button>
                                <button
                                    className={`sort-btn ${currentSort === 'newest' ? 'active' : ''}`}
                                    onClick={() => handleSortClick('newest')}
                                >
                                    Newest
                                </button>
                            </div>
                        </div>

                        <div className="equipment-grid">
                            {paginatedEquipment.length > 0 ? (
                                paginatedEquipment.map(item => {
                                    const buttonInfo = getButtonText(item)
                                    const isInWishlist = wishlist.some(i => i.id === item.id)
                                    return (
                                        <div key={item.id} className="equipment-card">
                                            <span className={`equipment-badge ${getBadgeClass(item.badge)}`}>
                                                {getBadgeText(item.badge)}
                                            </span>
                                            <div className="equipment-image" onClick={() => setSelectedItem(item)}>
                                                <img src={item.image} alt={item.name} />
                                            </div>
                                            <div className="equipment-info">
                                                <div className="equipment-category">
                                                    {categories.find(c => c.id === item.category)?.name || item.category}
                                                </div>
                                                <h3 className="equipment-title">{item.name}</h3>
                                                <div className="equipment-seller">
                                                    <i className="fas fa-user"></i>
                                                    <span>{item.seller} · {item.locationName.split(',')[1]?.trim()}</span>
                                                </div>
                                                <div className="equipment-specs">
                                                    {item.specs.slice(0, 3).map((spec, idx) => (
                                                        <div key={idx} className="spec-item">
                                                            <i className={`fas ${spec.icon}`}></i>
                                                            <span>{spec.label}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                                <div className="equipment-details">
                                                    {getPriceDisplay(item)}
                                                </div>
                                                <div className="equipment-location">
                                                    <i className="fas fa-map-marker-alt"></i>
                                                    <span>{item.locationName} · {item.distance}</span>
                                                </div>
                                                <div className="equipment-actions">
                                                    <button
                                                        className={getButtonClass(item)}
                                                        onClick={() => addToCart(item, buttonInfo.action)}
                                                    >
                                                        <i className={`fas ${buttonInfo.icon}`}></i> {buttonInfo.text}
                                                    </button>
                                                    <button
                                                        className="btn-contact"
                                                        onClick={() => { setSelectedItem(item); setShowContactModal(true); }}
                                                    >
                                                        <i className="fas fa-phone"></i> Contact
                                                    </button>
                                                    <button
                                                        className={`btn-wishlist ${isInWishlist ? 'active' : ''}`}
                                                        onClick={() => toggleWishlist(item)}
                                                    >
                                                        <i className={`${isInWishlist ? 'fas' : 'far'} fa-heart`}></i>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })
                            ) : (
                                <div className="no-results">
                                    <i className="fas fa-search"></i>
                                    <h3>No equipment found</h3>
                                    <p>Try adjusting your filters</p>
                                </div>
                            )}
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="pagination">
                                <button
                                    className="page-btn"
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={currentPage === 1}
                                >
                                    <i className="fas fa-chevron-left"></i>
                                </button>

                                {getPaginationButtons().map((btn, idx) => (
                                    btn === '...' ? (
                                        <span key={idx} className="page-dots">...</span>
                                    ) : (
                                        <button
                                            key={idx}
                                            className={`page-btn ${currentPage === btn ? 'active' : ''}`}
                                            onClick={() => handlePageChange(btn)}
                                        >
                                            {btn}
                                        </button>
                                    )
                                ))}

                                <button
                                    className="page-btn"
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                >
                                    <i className="fas fa-chevron-right"></i>
                                </button>
                            </div>
                        )}
                    </div>
                </section>

                {/* Featured Sellers */}
                <section className="sellers-section">
                    <div className="container">
                        <div className="section-header">
                            <h2>Top Equipment Sellers</h2>
                            <a href="#" style={{ color: 'var(--moss)', textDecoration: 'none' }}
                                onClick={(e) => { e.preventDefault(); showToast('View all sellers'); }}>
                                View All →
                            </a>
                        </div>

                        <div className="sellers-grid">
                            {sellers.map((seller, index) => (
                                <div key={index} className="seller-card" onClick={() => showToast(`Viewing ${seller.name}'s profile`)}>
                                    <div className="seller-avatar">
                                        <img src={seller.image} alt={seller.name} />
                                    </div>
                                    <h3 className="seller-name">{seller.name}</h3>
                                    <p className="seller-location">{seller.location}</p>
                                    <div className="seller-stats">
                                        <div className="seller-stat">
                                            <div className="number">{seller.equipment}</div>
                                            <div className="label">Equipments</div>
                                        </div>
                                        <div className="seller-stat">
                                            <div className="number">{seller.rating}</div>
                                            <div className="label">Rating</div>
                                        </div>
                                    </div>
                                    <div className="seller-rating">
                                        {[...Array(5)].map((_, i) => (
                                            <i key={i} className={`fas fa-star ${i < Math.floor(seller.rating) ? 'active' : i < seller.rating ? 'fa-star-half-alt' : 'far fa-star'}`}></i>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Rental Tips */}
                <section className="tips-section">
                    <div className="container">
                        <div className="section-header">
                            <h2>Equipment Rental Tips</h2>
                            <p>Make the most of your farm equipment rentals</p>
                        </div>

                        <div className="tips-grid">
                            {tips.map((tip, index) => (
                                <div key={index} className="tip-card">
                                    <div className="tip-icon">
                                        <i className={`fas ${tip.icon}`}></i>
                                    </div>
                                    <h3>{tip.title}</h3>
                                    <p>{tip.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            {/* Cart Widget */}
            <div className="cart-widget" onClick={() => setCartOpen(!cartOpen)}>
                <i className="fas fa-shopping-cart"></i>
                <div className="cart-count">{cartItems.length}</div>
            </div>


            {/* Fixed Cart Sidebar */}
            <div className={`side-panel cart-side-panel ${cartOpen ? 'open' : ''}`}>
                <div className="side-panel-header">
                    <h3>Equipment Cart ({cartItems.length})</h3>
                    <button className="close-panel" onClick={() => setCartOpen(false)}>&times;</button>
                </div>
                <div className="side-panel-content">
                    {cartItems.length === 0 ? (
                        <div className="empty-side-panel">
                            <i className="fas fa-tractor"></i>
                            <p>Your cart is empty</p>
                        </div>
                    ) : (
                        <div className="side-items-list">
                            {cartItems.map((item, index) => (
                                <div key={index} className="side-item">
                                    <div className="side-item-image">
                                        <img src={item.image} alt={item.name} />
                                    </div>
                                    <div className="side-item-info">
                                        <h4>{item.name}</h4>
                                        <div className="side-item-tag">{item.cartAction}</div>
                                        <div className="side-item-price">
                                            {item.cartAction === 'Rent' ? `₹${item.price}/acre` : `₹${item.price.toLocaleString()}`}
                                        </div>
                                    </div>
                                    <button className="side-item-remove" onClick={() => removeFromCart(index)}>
                                        <i className="fas fa-trash-alt"></i>
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                {cartItems.length > 0 && (
                    <div className="side-panel-footer">
                        <div className="side-total">
                            <span>Total Estimate:</span>
                            <span>₹{cartTotal.toLocaleString()}</span>
                        </div>
                        <button className="side-checkout-btn" onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
                    </div>
                )}
            </div>

            {/* Equipment Detail Modal */}
            {selectedItem && !showContactModal && (
                <div className="equipment-modal-overlay" onClick={() => setSelectedItem(null)}>
                    <div className="equipment-modal" onClick={e => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setSelectedItem(null)}>&times;</button>
                        <div className="modal-grid">
                            <div className="modal-image">
                                <img src={selectedItem.image} alt={selectedItem.name} />
                            </div>
                            <div className="modal-details">
                                <span className="modal-badge">{getBadgeText(selectedItem.badge)}</span>
                                <h2>{selectedItem.name}</h2>
                                <p className="modal-location"><i className="fas fa-map-marker-alt"></i> {selectedItem.locationName}</p>
                                
                                <div className="modal-price-box">
                                    <span className="label">{selectedItem.type === 'rent' ? 'Rental Rate (Per Acre)' : 'Selling Price'}</span>
                                    <span className="value">₹{selectedItem.price.toLocaleString()}{selectedItem.priceType === 'acre' ? '/acre' : ''}</span>
                                </div>

                                <div className="modal-specs-grid">
                                    {selectedItem.specs.map((spec, i) => (
                                        <div key={i} className="spec-item">
                                            <i className={`fas ${spec.icon}`}></i>
                                            <span>{spec.label}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="modal-actions">
                                    <button className="btn-primary" onClick={() => { addToCart(selectedItem, getButtonText(selectedItem).action); setSelectedItem(null); }}>
                                        {getButtonText(selectedItem).text}
                                    </button>
                                    <button className="btn-secondary" onClick={() => setShowContactModal(true)}>
                                        <i className="fas fa-comment-dots"></i> Message Seller
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Contact Seller Modal */}
            {showContactModal && selectedItem && (
                <div className="equipment-modal-overlay" onClick={() => setShowContactModal(false)}>
                    <div className="contact-modal" onClick={e => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setShowContactModal(false)}>&times;</button>
                        <h3>Contact {selectedItem.seller}</h3>
                        <p>Regarding: <strong>{selectedItem.name}</strong></p>
                        <form onSubmit={(e) => { e.preventDefault(); showToast("Message sent to seller!"); setShowContactModal(false); setSelectedItem(null); }}>
                            <div className="form-group">
                                <label>Your Message</label>
                                <textarea required placeholder="I am interested in this equipment. Please share more details..."></textarea>
                            </div>
                            <button type="submit" className="btn-primary">Send Message</button>
                        </form>
                    </div>
                </div>
            )}

            {/* Fixed Wishlist Sidebar */}
            <div className={`side-panel wishlist-side-panel ${wishlistOpen ? 'open' : ''}`}>
                <div className="side-panel-header">
                    <h3>Saved Equipment ({wishlist.length})</h3>
                    <button className="close-panel" onClick={() => setWishlistOpen(false)}>&times;</button>
                </div>
                <div className="side-panel-content">
                    {wishlist.length === 0 ? (
                        <div className="empty-side-panel">
                            <i className="fas fa-heart"></i>
                            <p>Your wishlist is empty</p>
                        </div>
                    ) : (
                        <div className="side-items-list">
                            {wishlist.map((item, index) => {
                                // Skip if item is just an ID (legacy data)
                                if (typeof item !== 'object' || !item) return null;
                                
                                return (
                                    <div key={index} className="side-item">
                                        <div className="side-item-image">
                                            <img src={item.image} alt={item.name} />
                                        </div>
                                        <div className="side-item-info">
                                            <h4>{item.name || 'Equipment'}</h4>
                                            <div className="side-item-price">₹{(item.price || 0).toLocaleString()}{item.priceType === 'acre' ? '/acre' : ''}</div>
                                            <button className="side-add-cart-btn" onClick={() => {
                                                addToCart(item, getButtonText(item).action)
                                                toggleWishlist(item)
                                            }}>Add to Cart</button>
                                        </div>
                                        <button className="side-item-remove" onClick={() => toggleWishlist(item)}>
                                            <i className="fas fa-trash-alt"></i>
                                        </button>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* Sidebar Overlay */}
            {(cartOpen || wishlistOpen) && <div className="side-panel-overlay" onClick={() => { setCartOpen(false); setWishlistOpen(false); }}></div>}

            <PrivateFooter />
            <ScrollToTop />
            <Toast />
        </>
    )
}

export default Equipments