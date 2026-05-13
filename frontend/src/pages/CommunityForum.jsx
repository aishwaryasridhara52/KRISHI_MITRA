import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PrivateHeader from '../components/common/PrivateHeader'
import Footer from '../components/common/PrivateFooter'
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import './CommunityForum.css'

const CommunityForum = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [activeTab, setActiveTab] = useState('all')
    const [searchTerm, setSearchTerm] = useState('')
    const [showModal, setShowModal] = useState(false)
    const [newTopic, setNewTopic] = useState({
        title: '',
        category: '',
        type: '',
        content: ''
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
            showToast('Welcome to Community Forum!')
        }, 1000)
    }, [navigate])

    const showToast = (message) => {
        const toastEvent = new CustomEvent('showToast', {
            detail: { message }
        })
        window.dispatchEvent(toastEvent)
    }

    const topics = [
        {
            id: 1,
            title: 'Best practices for organic wheat farming?',
            badge: 'question',
            badgeClass: 'badge-question',
            tags: ['Wheat', 'Organic Farming'],
            time: '2 hours ago',
            excerpt: "I'm planning to convert my 5-acre wheat farm to organic. What are the best practices and how long does conversion take?",
            replies: 8,
            views: 124,
            author: 'Gurpreet Singh',
            authorLocation: 'Punjab'
        },
        {
            id: 2,
            title: 'PM-KISAN 17th installment status check',
            badge: 'question',
            badgeClass: 'badge-question',
            tags: ['Schemes', 'PM-KISAN'],
            time: '1 day ago',
            excerpt: "Has anyone received the 17th installment? My status shows 'pending' since 2 weeks. What should I do?",
            replies: 23,
            views: 412,
            author: 'Ramesh Patel',
            authorLocation: 'Gujarat'
        },
        {
            id: 3,
            title: '🚜 Tractor rental rates in Maharashtra',
            badge: 'discussion',
            badgeClass: 'badge-discussion',
            tags: ['Equipment', 'Rental'],
            time: '2 days ago',
            excerpt: 'What are the current rental rates for tractors in Maharashtra? Looking for 50HP tractor for 2 weeks.',
            replies: 12,
            views: 189,
            author: 'Suresh Jadhav',
            authorLocation: 'Maharashtra'
        },
        {
            id: 4,
            title: '💰 Best market prices for onions this week',
            badge: 'announcement',
            badgeClass: 'badge-announcement',
            tags: ['Market', 'Prices'],
            time: '3 days ago',
            excerpt: 'Sharing current onion prices across major mandis: Delhi ₹2,100/q, Mumbai ₹2,250/q, Bengaluru ₹2,150/q',
            replies: 31,
            views: 567,
            author: 'AgroPredict Team',
            authorLocation: 'Official'
        },
        {
            id: 5,
            title: '🌱 Natural pest control for brinjal',
            badge: 'question',
            badgeClass: 'badge-question',
            tags: ['Pest Control', 'Organic'],
            time: '4 days ago',
            excerpt: 'Looking for organic methods to control fruit borer in brinjal. Any tried and tested remedies?',
            replies: 9,
            views: 145,
            author: 'Meena Kumari',
            authorLocation: 'Tamil Nadu'
        }
    ]

    const categories = [
        { id: 'all', name: 'All Topics', icon: 'fa-compass', count: '3.2K' },
        { id: 'crops', name: 'Crop Farming', icon: 'fa-seedling', count: '1.2K' },
        { id: 'equipment', name: 'Equipment', icon: 'fa-tractor', count: '567' },
        { id: 'schemes', name: 'Govt Schemes', icon: 'fa-gov', count: '432' },
        { id: 'market', name: 'Market Prices', icon: 'fa-store', count: '345' },
        { id: 'organic', name: 'Organic Farming', icon: 'fa-leaf', count: '278' }
    ]

    const activeUsers = [
        { name: 'Gurpreet Singh', status: 'online' },
        { name: 'Lakshmi Devi', status: 'online' },
        { name: 'Ramesh Patel', status: 'offline' },
        { name: 'Suresh Jadhav', status: 'online' },
        { name: 'Meena Kumari', status: 'offline' }
    ]

    const forumStats = [
        { icon: 'fa-users', name: 'Total Members', count: '12.5K' },
        { icon: 'fa-comments', name: 'Total Posts', count: '18.7K' },
        { icon: 'fa-check-circle', name: 'Solved Topics', count: '2.1K' },
        { icon: 'fa-user-tie', name: 'Experts Online', count: '24' }
    ]

    const handleTabChange = (tab) => {
        setActiveTab(tab)
        showToast(`Showing ${tab} topics`)
    }

    const handleCategoryClick = (category) => {
        showToast(`Filtering by category: ${category}`)
    }

    const handleSearch = (e) => {
        setSearchTerm(e.target.value)
        if (e.target.value.length > 2) {
            showToast(`Searching for "${e.target.value}"...`)
        }
    }

    const openNewTopicModal = () => {
        setShowModal(true)
    }

    const closeNewTopicModal = () => {
        setShowModal(false)
        setNewTopic({ title: '', category: '', type: '', content: '' })
    }

    const handleInputChange = (e) => {
        const { id, value } = e.target
        setNewTopic(prev => ({
            ...prev,
            [id]: value
        }))
    }

    const createNewTopic = (e) => {
        e.preventDefault()
        showToast(`New topic "${newTopic.title}" created!`)
        closeNewTopicModal()
    }

    const filteredTopics = topics.filter(topic =>
        (topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            topic.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
            topic.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
    ).sort((a, b) => {
        if (activeTab === 'popular') {
            return b.views - a.views
        }
        if (activeTab === 'unanswered') {
            return a.replies - b.replies
        }
        if (activeTab === 'solved') {
            // Mock solved by sorting by most replies for now, or if a topic has a solved property
            return b.replies - a.replies
        }
        return 0 // default 'all'
    })

    const userName = user?.name || user?.email?.split('@')[0] || 'Rajesh Kumar'

    return (
        <>
            <PrivateHeader />
            <main className="forum-page">
                {/* Page Header */}
                <section className="page-header">
                    <div className="container">
                        <div className="page-header-container">
                            <div>
                                <h1><i className="fas fa-users"></i> Farmer Community</h1>
                                <p>Connect, share, and learn from fellow farmers</p>
                            </div>
                            <div className="header-stats">
                                <div className="header-stat">
                                    <div className="number">12.5K+</div>
                                    <div className="label">Members</div>
                                </div>
                                <div className="header-stat">
                                    <div className="number">3.2K+</div>
                                    <div className="label">Discussions</div>
                                </div>
                                <div className="header-stat">
                                    <div className="number">500+</div>
                                    <div className="label">Experts</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Forum Container */}
                <div className="container">
                    <div className="forum-container">
                        {/* Main Content */}
                        <div className="forum-main">
                            {/* Forum Header */}
                            <div className="forum-header">
                                <div className="forum-tabs">
                                    <button
                                        className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
                                        onClick={() => handleTabChange('all')}
                                    >
                                        All Topics
                                    </button>
                                    <button
                                        className={`tab-btn ${activeTab === 'popular' ? 'active' : ''}`}
                                        onClick={() => handleTabChange('popular')}
                                    >
                                        Popular
                                    </button>
                                    <button
                                        className={`tab-btn ${activeTab === 'unanswered' ? 'active' : ''}`}
                                        onClick={() => handleTabChange('unanswered')}
                                    >
                                        Unanswered
                                    </button>
                                    <button
                                        className={`tab-btn ${activeTab === 'solved' ? 'active' : ''}`}
                                        onClick={() => handleTabChange('solved')}
                                    >
                                        Solved
                                    </button>
                                </div>
                                <button className="btn-new-topic" onClick={openNewTopicModal}>
                                    <i className="fas fa-plus"></i> New Topic
                                </button>
                            </div>

                            {/* Search Bar */}
                            <div className="search-bar">
                                <i className="fas fa-search"></i>
                                <input
                                    type="text"
                                    placeholder="Search discussions..."
                                    value={searchTerm}
                                    onChange={handleSearch}
                                />
                            </div>

                            {/* Topics List */}
                            <div className="topics-list">
                                {filteredTopics.map(topic => (
                                    <div key={topic.id} className="topic-card">
                                        <div className="topic-header">
                                            <a href="#" className="topic-title" onClick={(e) => e.preventDefault()}>
                                                {topic.title}
                                            </a>
                                            <span className={`topic-badge ${topic.badgeClass}`}>
                                                {topic.badge.charAt(0).toUpperCase() + topic.badge.slice(1)}
                                            </span>
                                        </div>
                                        <div className="topic-meta">
                                            <span><i className="fas fa-tag"></i> {topic.tags.join(', ')}</span>
                                            <span><i className="fas fa-clock"></i> Posted {topic.time}</span>
                                        </div>
                                        <p className="topic-excerpt">{topic.excerpt}</p>
                                        <div className="topic-footer">
                                            <div className="topic-stats">
                                                <span><i className="fas fa-reply"></i> {topic.replies} replies</span>
                                                <span><i className="fas fa-eye"></i> {topic.views} views</span>
                                            </div>
                                            <div className="topic-author">
                                                <div className="author-avatar">
                                                    <i className="fas fa-user"></i>
                                                </div>
                                                <div className="author-info">
                                                    <span className="author-name">{topic.author}</span>
                                                    <span className="author-time">{topic.authorLocation}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            <div className="pagination">
                                <button className="page-btn" disabled><i className="fas fa-chevron-left"></i></button>
                                <button className="page-btn active">1</button>
                                <button className="page-btn">2</button>
                                <button className="page-btn">3</button>
                                <span className="page-dots">...</span>
                                <button className="page-btn">8</button>
                                <button className="page-btn"><i className="fas fa-chevron-right"></i></button>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="forum-sidebar">
                            {/* User Card */}
                            <div className="user-card">
                                <div className="user-avatar-large">
                                    <i className="fas fa-user"></i>
                                </div>
                                <div className="user-name-large">{userName}</div>
                                <div className="user-role">Farmer · Punjab</div>
                                <div className="user-stats">
                                    <div className="user-stat">
                                        <div className="value">23</div>
                                        <div className="label">Posts</div>
                                    </div>
                                    <div className="user-stat">
                                        <div className="value">45</div>
                                        <div className="label">Replies</div>
                                    </div>
                                    <div className="user-stat">
                                        <div className="value">12</div>
                                        <div className="label">Solutions</div>
                                    </div>
                                </div>
                                <button className="btn-profile" onClick={() => showToast('Viewing profile')}>
                                    <i className="fas fa-user"></i> View Profile
                                </button>
                            </div>

                            {/* Categories */}
                            <div className="categories-card">
                                <h3>Categories</h3>
                                <ul className="categories-list">
                                    {categories.map(category => (
                                        <li
                                            key={category.id}
                                            className="category-item"
                                            onClick={() => handleCategoryClick(category.name)}
                                        >
                                            <span className="category-name">
                                                <i className={`fas ${category.icon}`}></i> {category.name}
                                            </span>
                                            <span className="category-count">{category.count}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Active Users */}
                            <div className="users-card">
                                <h3>Active Now</h3>
                                <div className="users-list">
                                    {activeUsers.map((user, index) => (
                                        <div key={index} className="user-row">
                                            <div className="user-row-avatar">
                                                <i className="fas fa-user"></i>
                                            </div>
                                            <div className="user-row-info">
                                                <div className="user-row-name">{user.name}</div>
                                                <div className="user-row-status">
                                                    <span className={`status-dot ${user.status}`}></span>
                                                    {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Forum Stats */}
                            <div className="categories-card">
                                <h3>Forum Stats</h3>
                                <ul className="categories-list">
                                    {forumStats.map((stat, index) => (
                                        <li key={index} className="category-item">
                                            <span className="category-name">
                                                <i className={`fas ${stat.icon}`}></i> {stat.name}
                                            </span>
                                            <span className="category-count">{stat.count}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* New Topic Modal */}
                {showModal && (
                    <div className="modal show">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h2>Create New Topic</h2>
                                <button className="modal-close" onClick={closeNewTopicModal}>&times;</button>
                            </div>
                            <form onSubmit={createNewTopic}>
                                <div className="form-group">
                                    <label>Title</label>
                                    <input
                                        type="text"
                                        id="title"
                                        placeholder="e.g., Best practices for organic farming"
                                        value={newTopic.title}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Category</label>
                                    <select id="category" value={newTopic.category} onChange={handleInputChange} required>
                                        <option value="">Select category</option>
                                        <option value="crops">Crop Farming</option>
                                        <option value="pests">Pest & Disease</option>
                                        <option value="equipment">Equipment</option>
                                        <option value="schemes">Government Schemes</option>
                                        <option value="market">Market Prices</option>
                                        <option value="organic">Organic Farming</option>
                                        <option value="general">General Discussion</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Topic Type</label>
                                    <select id="type" value={newTopic.type} onChange={handleInputChange} required>
                                        <option value="">Select type</option>
                                        <option value="question">Question</option>
                                        <option value="discussion">Discussion</option>
                                        <option value="announcement">Announcement</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Content</label>
                                    <textarea
                                        id="content"
                                        placeholder="Write your question or discussion here..."
                                        value={newTopic.content}
                                        onChange={handleInputChange}
                                        required
                                    ></textarea>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn-cancel" onClick={closeNewTopicModal}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn-submit">
                                        Post Topic
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </main>
            <Footer />
            <ScrollToTop />
            <Toast />
        </>
    )
}

export default CommunityForum