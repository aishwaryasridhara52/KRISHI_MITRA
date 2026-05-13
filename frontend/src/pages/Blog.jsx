import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PrivateHeader from '../components/common/PrivateHeader' // Changed from PublicHeader
import Footer from '../components/common/Footer'
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import './Blog.css'

const Blog = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [activeTab, setActiveTab] = useState('all')

    useEffect(() => {
        // Check if user is logged in (blog requires authentication)
        const userData = JSON.parse(localStorage.getItem('user') || sessionStorage.getItem('user'))

        if (!userData) {
            // Redirect to login if not authenticated
            navigate('/login')
            return
        }

        setUser(userData)

        // Show welcome toast
        setTimeout(() => {
            showToast(`Welcome back, ${userData.name?.split(' ')[0] || 'Farmer'}!`)
        }, 1000)
    }, [navigate])

    const showToast = (message) => {
        const toastEvent = new CustomEvent('showToast', {
            detail: { message }
        })
        window.dispatchEvent(toastEvent)
    }

    const categories = [
        { id: 'all', name: 'All' },
        { id: 'farming-tips', name: 'Farming Tips' },
        { id: 'technology', name: 'Technology' },
        { id: 'market-trends', name: 'Market Trends' },
        { id: 'success-stories', name: 'Success Stories' },
        { id: 'sustainability', name: 'Sustainability' }
    ]

    const featuredPost = {
        id: 1,
        title: '10 Sustainable Farming Practices for Higher Yields',
        category: 'Featured',
        author: 'Dr. Arun Sharma',
        date: 'March 15, 2025',
        readTime: '8 min read',
        excerpt: 'Discover how sustainable farming practices can increase your crop yields while protecting the environment. Learn about crop rotation, integrated pest management, and water conservation techniques that are transforming Indian agriculture.',
        image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9',
        views: '4.2K'
    }

    const articles = [
        {
            id: 2,
            title: 'How to Prepare Your Soil for Monsoon Crops',
            category: 'farming-tips',
            categoryName: 'Farming Tips',
            author: 'Priya Singh',
            date: 'Mar 12, 2025',
            readTime: '5 min read',
            excerpt: 'Essential soil preparation techniques for Kharif season to ensure healthy crop growth and maximum yields.',
            image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=2070&auto=format&fit=crop',
            views: '1.2K'
        },
        {
            id: 3,
            title: 'AI-Powered Pest Detection: A Farmer\'s Guide',
            category: 'technology',
            categoryName: 'Technology',
            author: 'Rajesh Kumar',
            date: 'Mar 10, 2025',
            readTime: '6 min read',
            excerpt: 'How artificial intelligence is helping farmers detect pest infestations early and save their crops.',
            image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop',
            views: '2.5K'
        },
        {
            id: 4,
            title: 'From 2 Acres to 50 Lakhs: A Farmer\'s Journey',
            category: 'success-stories',
            categoryName: 'Success Stories',
            author: 'Suresh Patil',
            date: 'Mar 8, 2025',
            readTime: '7 min read',
            excerpt: 'How a small farmer from Maharashtra used smart farming techniques to multiply his income.',
            image: 'https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?q=80&w=2070&auto=format&fit=crop',
            views: '3.8K'
        },
        {
            id: 5,
            title: 'Mandi Price Trends: What to Expect in 2025',
            category: 'market-trends',
            categoryName: 'Market Trends',
            author: 'Anita Desai',
            date: 'Mar 5, 2025',
            readTime: '4 min read',
            excerpt: 'Analysis of current market trends and price predictions for major crops in the coming months.',
            image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9',
            views: '1.5K'
        },
        {
            id: 6,
            title: 'Organic Pest Control: Natural Solutions That Work',
            category: 'farming-tips',
            categoryName: 'Farming Tips',
            author: 'Lakshmi Devi',
            date: 'Mar 3, 2025',
            readTime: '5 min read',
            excerpt: 'Effective and eco-friendly pest control methods using neem, companion planting, and beneficial insects.',
            image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449',
            views: '2.1K'
        },
        {
            id: 7,
            title: 'Drones in Agriculture: A Beginner\'s Guide',
            category: 'technology',
            categoryName: 'Technology',
            author: 'Vikram Reddy',
            date: 'Feb 28, 2025',
            readTime: '6 min read',
            excerpt: 'How drones are revolutionizing crop monitoring, spraying, and field analysis for Indian farmers.',
            image: 'https://images.pexels.com/photos/2132250/pexels-photo-2132250.jpeg',
            views: '1.8K'
        },
        {
            id: 8,
            title: 'Water Conservation Techniques for Dry Regions',
            category: 'sustainability',
            categoryName: 'Sustainability',
            author: 'Dr. Meena Sharma',
            date: 'Feb 25, 2025',
            readTime: '5 min read',
            excerpt: 'Innovative irrigation methods and water-saving practices for farmers in water-scarce areas.',
            image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1974&auto=format&fit=crop',
            views: '1.3K'
        },
        {
            id: 9,
            title: 'Complete Guide to PM-KISAN Scheme 2025',
            category: 'schemes',
            categoryName: 'Schemes',
            author: 'AgroPredict Team',
            date: 'Feb 22, 2025',
            readTime: '4 min read',
            excerpt: 'Everything you need to know about PM-KISAN scheme, eligibility, application process, and latest updates.',
            image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=2070&auto=format&fit=crop',
            views: '3.2K'
        },
        {
            id: 10,
            title: 'Organic Produce: Premium Prices and Growing Demand',
            category: 'market-trends',
            categoryName: 'Market Trends',
            author: 'Rahul Gupta',
            date: 'Feb 20, 2025',
            readTime: '5 min read',
            excerpt: 'How farmers can tap into the growing organic market and get 30-50% higher prices for their produce.',
            image: 'https://images.unsplash.com/photo-1471193945509-9ad0617afabf',
            views: '1.9K'
        }
    ]

    const popularPosts = [
        { id: 11, title: '5 Common Farming Mistakes to Avoid', views: '3.2K', time: '4 min' },
        { id: 12, title: 'New High-Yield Wheat Variety Released', views: '2.8K', time: '3 min' },
        { id: 13, title: 'Monsoon Forecast 2025: What Farmers Need to Know', views: '2.5K', time: '5 min' },
        { id: 14, title: 'Subsidy on Drip Irrigation Increased to 70%', views: '2.1K', time: '3 min' }
    ]

    const filteredArticles = articles.filter(article => {
        const matchesSearch = searchTerm === '' ||
            article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory

        return matchesSearch && matchesCategory
    })

    const handleTabChange = (tabId) => {
        setActiveTab(tabId)
        setSelectedCategory(tabId)
        showToast(`Showing ${tabId === 'all' ? 'all' : tabId.replace('-', ' ')} articles`)
    }

    const handleSearch = (e) => {
        setSearchTerm(e.target.value)
    }

    const handleCategoryFilter = (e) => {
        setSelectedCategory(e.target.value)
    }

    const [selectedArticle, setSelectedArticle] = useState(null)

    const handleArticleClick = (article) => {
        setSelectedArticle(article)
        window.scrollTo(0, 0)
        showToast(`Opening: ${article.title}`)
    }

    const handleBackToBlog = () => {
        setSelectedArticle(null)
        window.scrollTo(0, 0)
    }

    const handleSubscribe = () => {
        showToast('Thank you for subscribing!')
    }

    const userName = user?.name || user?.email?.split('@')[0] || 'Farmer'

    return (
        <>
            <PrivateHeader />
            <main className="blog-page">
                {selectedArticle ? (
                    <article className="article-detail">
                        <div className="container">
                            <button className="back-to-blog" onClick={handleBackToBlog}>
                                <i className="fas fa-arrow-left"></i> Back to Blog
                            </button>
                            <div className="article-header">
                                <span className="article-category-tag">{selectedArticle.categoryName || selectedArticle.category}</span>
                                <h1 className="article-title">{selectedArticle.title}</h1>
                                <div className="article-meta-large">
                                    <div className="meta-item">
                                        <i className="fas fa-user-circle"></i>
                                        <div>
                                            <span className="meta-label">Author</span>
                                            <span className="meta-value">{selectedArticle.author}</span>
                                        </div>
                                    </div>
                                    <div className="meta-item">
                                        <i className="fas fa-calendar-alt"></i>
                                        <div>
                                            <span className="meta-label">Published</span>
                                            <span className="meta-value">{selectedArticle.date}</span>
                                        </div>
                                    </div>
                                    <div className="meta-item">
                                        <i className="fas fa-clock"></i>
                                        <div>
                                            <span className="meta-label">Reading Time</span>
                                            <span className="meta-value">{selectedArticle.readTime || '5 min read'}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="article-hero-image">
                                <img src={selectedArticle.image} alt={selectedArticle.title} />
                            </div>
                            <div className="article-body">
                                <p className="lead-text">{selectedArticle.excerpt}</p>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
                                <h3>Key Takeaways</h3>
                                <ul>
                                    <li>Modern farming techniques can significantly improve yield.</li>
                                    <li>Sustainable practices are essential for long-term soil health.</li>
                                    <li>Market trends should guide crop selection for maximum profit.</li>
                                </ul>
                                <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
                                <blockquote>
                                    "Agriculture is the most healthful, most useful and most noble employment of man." - George Washington
                                </blockquote>
                                <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
                            </div>
                            <div className="article-footer-tags">
                                <span>Tags:</span>
                                <span className="tag">#Agriculture</span>
                                <span className="tag">#FarmingTips</span>
                                <span className="tag">#RuralDevelopment</span>
                            </div>
                        </div>
                    </article>
                ) : (
                    <>
                        {/* Page Header */}
                        <section className="page-header">
                            <div className="container">
                                <div className="page-header-container">
                                    <div>
                                        <h1><i className="fas fa-blog"></i> Agriculture Blog</h1>
                                        <p>Insights, tips, and stories from the farming community</p>
                                        {user && (
                                            <div className="welcome-message">
                                                <i className="fas fa-leaf"></i> Welcome, {userName}!
                                            </div>
                                        )}
                                    </div>
                                    <div className="header-stats">
                                        <div className="header-stat">
                                            <div className="number">150+</div>
                                            <div className="label">Articles</div>
                                        </div>
                                        <div className="header-stat">
                                            <div className="number">45K+</div>
                                            <div className="label">Readers</div>
                                        </div>
                                        <div className="header-stat">
                                            <div className="number">12</div>
                                            <div className="label">Experts</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Search & Filter */}
                        <section className="search-section">
                            <div className="container">
                                <div className="search-container">
                                    <div className="search-box">
                                        <i className="fas fa-search"></i>
                                        <input
                                            type="text"
                                            placeholder="Search articles..."
                                            value={searchTerm}
                                            onChange={handleSearch}
                                        />
                                    </div>

                                    <div className="filter-dropdown">
                                        <select value={selectedCategory} onChange={handleCategoryFilter}>
                                            <option value="all">All Categories</option>
                                            <option value="farming-tips">Farming Tips</option>
                                            <option value="technology">Technology</option>
                                            <option value="market-trends">Market Trends</option>
                                            <option value="success-stories">Success Stories</option>
                                            <option value="sustainability">Sustainability</option>
                                            <option value="schemes">Government Schemes</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Category Tabs */}
                        <div className="container">
                            <div className="category-tabs">
                                {categories.map(category => (
                                    <button
                                        key={category.id}
                                        className={`tab-btn ${activeTab === category.id ? 'active' : ''}`}
                                        onClick={() => handleTabChange(category.id)}
                                    >
                                        {category.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Featured Post */}
                        <section className="featured-section">
                            <div className="container">
                                <div className="featured-card">
                                    <div className="featured-image">
                                        <img src={featuredPost.image} alt={featuredPost.title} />
                                    </div>
                                    <div className="featured-content">
                                        <span className="featured-category">{featuredPost.category}</span>
                                        <h2 className="featured-title">{featuredPost.title}</h2>
                                        <div className="featured-meta">
                                            <span><i className="fas fa-user"></i> {featuredPost.author}</span>
                                            <span><i className="fas fa-calendar"></i> {featuredPost.date}</span>
                                            <span><i className="fas fa-clock"></i> {featuredPost.readTime}</span>
                                        </div>
                                        <p className="featured-excerpt">{featuredPost.excerpt}</p>
                                        <button className="read-more-btn" onClick={() => handleArticleClick(featuredPost)}>
                                            Read Full Article <i className="fas fa-arrow-right"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Blog Grid */}
                        <section className="blog-section">
                            <div className="container">
                                <div className="section-header">
                                    <h2>Latest Articles</h2>
                                </div>

                                {filteredArticles.length > 0 ? (
                                    <div className="blog-grid">
                                        {filteredArticles.map(article => (
                                            <div key={article.id} className="blog-card" onClick={() => handleArticleClick(article)}>
                                                <div className="blog-image">
                                                    <img src={article.image} alt={article.title} />
                                                    <span className="blog-category">{article.categoryName}</span>
                                                </div>
                                                <div className="blog-content">
                                                    <h3 className="blog-title">{article.title}</h3>
                                                    <div className="blog-meta">
                                                        <span><i className="fas fa-calendar"></i> {article.date}</span>
                                                        <span><i className="fas fa-clock"></i> {article.readTime}</span>
                                                    </div>
                                                    <p className="blog-excerpt">{article.excerpt.substring(0, 100)}...</p>
                                                    <div className="blog-footer">
                                                        <div className="blog-author">
                                                            <div className="author-avatar">
                                                                <i className="fas fa-user"></i>
                                                            </div>
                                                            <span className="author-name">{article.author}</span>
                                                        </div>
                                                        <span className="read-time">{article.views} reads</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="no-results">
                                        <i className="fas fa-search"></i>
                                        <h3>No articles found</h3>
                                        <p>Try adjusting your search or filter</p>
                                    </div>
                                )}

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
                        </section>

                        {/* Popular Posts */}
                        <section className="popular-section">
                            <div className="container">
                                <div className="section-header">
                                    <h2>Popular This Week</h2>
                                </div>

                                <div className="popular-grid">
                                    {popularPosts.map(post => (
                                        <div key={post.id} className="popular-card" onClick={() => handleArticleClick(post)}>
                                            <h4>{post.title}</h4>
                                            <div className="popular-meta">
                                                <span><i className="fas fa-eye"></i> {post.views} views</span>
                                                <span><i className="fas fa-clock"></i> {post.time}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* Newsletter Section */}
                        <section className="newsletter-section">
                            <div className="container">
                                <div className="newsletter-content">
                                    <h2>Never Miss an Update</h2>
                                    <p>Subscribe to our newsletter and get the latest farming articles delivered to your inbox</p>
                                    <div className="newsletter-form">
                                        <input
                                            type="email"
                                            className="newsletter-input"
                                            placeholder="Enter your email address"
                                        />
                                        <button className="newsletter-btn" onClick={handleSubscribe}>
                                            <i className="fas fa-paper-plane"></i> Subscribe
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </>
                )}
            </main>
            <Footer />
            <ScrollToTop />
            <Toast />
        </>
    )
}

export default Blog