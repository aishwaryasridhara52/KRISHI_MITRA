import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PrivateHeader from '../components/common/PrivateHeader'
import Footer from '../components/common/PrivateFooter'
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import './Marketplace.css'

const Marketplace = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [currentCategory, setCurrentCategory] = useState('all')
    const [currentLocation, setCurrentLocation] = useState('all')
    const [searchTerm, setSearchTerm] = useState('')
    const [currentSort, setCurrentSort] = useState('popular')
    const [currentPage, setCurrentPage] = useState(1)
    const [filteredProducts, setFilteredProducts] = useState([])
    const [wishlist, setWishlist] = useState([])
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('marketplaceCart')
        return savedCart ? JSON.parse(savedCart) : []
    })
    const [cartOpen, setCartOpen] = useState(false)
    const [wishlistOpen, setWishlistOpen] = useState(false)
    const productsPerPage = 8
    
    // Live Market Rates (Mock Data for Ticker)
    const marketRates = [
        { crop: "Wheat", price: "2,275", trend: "up", change: "+15" },
        { crop: "Paddy (Rice)", price: "2,183", trend: "down", change: "-10" },
        { crop: "Cotton", price: "7,020", trend: "up", change: "+45" },
        { crop: "Onion", price: "1,850", trend: "up", change: "+120" },
        { crop: "Soybean", price: "4,600", trend: "down", change: "-30" },
        { crop: "Turmeric", price: "13,500", trend: "up", change: "+250" },
        { crop: "Tomato", price: "2,400", trend: "down", change: "-80" }
    ]

    // Product Database
    const products = [
        // Vegetables (8 items)
        {
            id: 1,
            name: "Fresh Organic Carrots",
            category: "vegetables",
            categoryDisplay: "Vegetables",
            farmer: "Kumar Farms",
            location: "karnataka",
            locationDisplay: "Karnataka",
            price: 45,
            unit: "kg",
            minQuantity: "10kg",
            rating: 4.8,
            reviews: 124,
            organic: true,
            badge: "ORGANIC",
            image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&auto=format&fit=crop&q=80",
            popular: 95
        },
        {
            id: 2,
            name: "Fresh Vine Tomatoes",
            category: "vegetables",
            categoryDisplay: "Vegetables",
            farmer: "Reddy Farms",
            location: "andhra-pradesh",
            locationDisplay: "Andhra Pradesh",
            price: 35,
            unit: "kg",
            minQuantity: "5kg",
            rating: 4.5,
            reviews: 89,
            organic: false,
            badge: "FRESH",
            image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&auto=format&fit=crop",
            popular: 88
        },
        {
            id: 3,
            name: "Green Spinach",
            category: "vegetables",
            categoryDisplay: "Vegetables",
            farmer: "Patel Farms",
            location: "gujarat",
            locationDisplay: "Gujarat",
            price: 25,
            unit: "kg",
            minQuantity: "2kg",
            rating: 4.3,
            reviews: 56,
            organic: true,
            badge: "ORGANIC",
            image: "data:image/webp;base64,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",
            popular: 82
        },
        {
            id: 4,
            name: "Fresh Cauliflower",
            category: "vegetables",
            categoryDisplay: "Vegetables",
            farmer: "Singh Farms",
            location: "punjab",
            locationDisplay: "Punjab",
            price: 40,
            unit: "piece",
            minQuantity: "10 pieces",
            rating: 4.4,
            reviews: 67,
            organic: false,
            badge: "FRESH",
            image: "https://thumbs.dreamstime.com/b/fresh-cauliflower-10045801.jpg",
            popular: 79
        },
        {
            id: 5,
            name: "Green Peas",
            category: "vegetables",
            categoryDisplay: "Vegetables",
            farmer: "Yadav Farms",
            location: "up",
            locationDisplay: "Uttar Pradesh",
            price: 60,
            unit: "kg",
            minQuantity: "5kg",
            rating: 4.6,
            reviews: 92,
            organic: true,
            badge: "ORGANIC",
            image: "https://th.bing.com/th/id/OIP.w4mkhfIwlOKN_2WgMheq6AHaHa?w=167&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
            popular: 91
        },
        {
            id: 6,
            name: "Red Onions",
            category: "vegetables",
            categoryDisplay: "Vegetables",
            farmer: "Jadhav Farms",
            location: "maharashtra",
            locationDisplay: "Maharashtra",
            price: 30,
            unit: "kg",
            minQuantity: "20kg",
            rating: 4.2,
            reviews: 145,
            organic: false,
            badge: "BULK",
            image: "data:image/webp;base64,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",
            popular: 94
        },
        {
            id: 7,
            name: "Potatoes",
            category: "vegetables",
            categoryDisplay: "Vegetables",
            farmer: "Singh Farms",
            location: "punjab",
            locationDisplay: "Punjab",
            price: 25,
            unit: "kg",
            minQuantity: "25kg",
            rating: 4.1,
            reviews: 178,
            organic: false,
            badge: "BULK",
            image: "https://th.bing.com/th/id/OIP.Evz-JO1JkjhdaOQwDIYNQAHaE8?w=259&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
            popular: 87
        },
        {
            id: 8,
            name: "Green Chilies",
            category: "vegetables",
            categoryDisplay: "Vegetables",
            farmer: "Reddy Farms",
            location: "andhra-pradesh",
            locationDisplay: "Andhra Pradesh",
            price: 50,
            unit: "kg",
            minQuantity: "2kg",
            rating: 4.5,
            reviews: 67,
            organic: true,
            badge: "SPICY",
            image: "data:image/webp;base64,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",
            popular: 86
        },

        // Fruits (6 items)
        {
            id: 9,
            name: "Kashmiri Red Apples",
            category: "fruits",
            categoryDisplay: "Fruits",
            farmer: "Mountain Fresh",
            location: "kashmir",
            locationDisplay: "Kashmir",
            price: 180,
            unit: "kg",
            minQuantity: "5kg",
            rating: 4.9,
            reviews: 234,
            organic: false,
            badge: "PREMIUM",
            image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&auto=format&fit=crop",
            popular: 98
        },
        {
            id: 10,
            name: "Nagpur Oranges",
            category: "fruits",
            categoryDisplay: "Fruits",
            farmer: "Citrus Valley",
            location: "maharashtra",
            locationDisplay: "Maharashtra",
            price: 80,
            unit: "kg",
            minQuantity: "10kg",
            rating: 4.7,
            reviews: 156,
            organic: true,
            badge: "ORGANIC",
            image: "data:image/webp;base64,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",
            popular: 94
        },
        {
            id: 11,
            name: "Alphonso Mangoes",
            category: "fruits",
            categoryDisplay: "Fruits",
            farmer: "Konkan Farms",
            location: "maharashtra",
            locationDisplay: "Maharashtra",
            price: 250,
            unit: "kg",
            minQuantity: "5kg",
            rating: 4.9,
            reviews: 312,
            organic: true,
            badge: "KING",
            image: "data:image/webp;base64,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",
            popular: 99
        },
        {
            id: 12,
            name: "Bananas",
            category: "fruits",
            categoryDisplay: "Fruits",
            farmer: "Tropical Farms",
            location: "tamil-nadu",
            locationDisplay: "Tamil Nadu",
            price: 45,
            unit: "kg",
            minQuantity: "10kg",
            rating: 4.3,
            reviews: 89,
            organic: false,
            badge: "FRESH",
            image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=600&auto=format&fit=crop",
            popular: 85
        },
        {
            id: 13,
            name: "Grapes",
            category: "fruits",
            categoryDisplay: "Fruits",
            farmer: "Nashik Valley",
            location: "maharashtra",
            locationDisplay: "Maharashtra",
            price: 90,
            unit: "kg",
            minQuantity: "5kg",
            rating: 4.6,
            reviews: 112,
            organic: false,
            badge: "SEASONAL",
            image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?q=80&w=1974&auto=format&fit=crop",
            popular: 89
        },
        {
            id: 14,
            name: "Pomegranate",
            category: "fruits",
            categoryDisplay: "Fruits",
            farmer: "Solapur Farms",
            location: "maharashtra",
            locationDisplay: "Maharashtra",
            price: 120,
            unit: "kg",
            minQuantity: "5kg",
            rating: 4.7,
            reviews: 134,
            organic: true,
            badge: "ORGANIC",
            image: "data:image/webp;base64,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",
            popular: 92
        },

        // Grains (5 items)
        {
            id: 15,
            name: "Premium Organic Wheat",
            category: "grains",
            categoryDisplay: "Grains",
            farmer: "Green Fields",
            location: "punjab",
            locationDisplay: "Punjab",
            price: 2500,
            unit: "qtl",
            minQuantity: "5qtl",
            rating: 4.7,
            reviews: 89,
            organic: true,
            badge: "ORGANIC",
            image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&auto=format&fit=crop",
            popular: 93
        },
        {
            id: 16,
            name: "Premium Basmati Rice",
            category: "grains",
            categoryDisplay: "Grains",
            farmer: "Singh Farms",
            location: "haryana",
            locationDisplay: "Haryana",
            price: 3200,
            unit: "qtl",
            minQuantity: "2qtl",
            rating: 4.9,
            reviews: 156,
            organic: false,
            badge: "PREMIUM",
            image: "https://www.thespruceeats.com/thmb/dcr8sHq3QyEfm2DmmRTK4UZ2uiA=/5184x3456/filters:no_upscale():max_bytes(150000):strip_icc()/basmati-rice-in-a-bowl-with-a-spoon-519309138-7ca58970c0914bb9b117d43cb09d7dd8.jpg",
            popular: 97
        },
        {
            id: 17,
            name: "Toor Dal",
            category: "grains",
            categoryDisplay: "Grains",
            farmer: "Patel Farms",
            location: "gujarat",
            locationDisplay: "Gujarat",
            price: 4500,
            unit: "qtl",
            minQuantity: "2qtl",
            rating: 4.5,
            reviews: 67,
            organic: false,
            badge: "FRESH",
            image: "https://organofarmstore.co.in/wp-content/uploads/2023/09/toor-dal.jpg",
            popular: 86
        },
        {
            id: 18,
            name: "Chana Dal",
            category: "grains",
            categoryDisplay: "Grains",
            farmer: "Yadav Farms",
            location: "up",
            locationDisplay: "Uttar Pradesh",
            price: 3800,
            unit: "qtl",
            minQuantity: "3qtl",
            rating: 4.4,
            reviews: 78,
            organic: false,
            badge: "BULK",
            image: "https://th.bing.com/th/id/OIP.r4ILORhi27VMBGBxFlxB6AHaE8?w=284&h=189&c=7&r=0&o=7&pid=1.7&rm=3",
            popular: 84
        },
        {
            id: 19,
            name: "Corn",
            category: "grains",
            categoryDisplay: "Grains",
            farmer: "Kumar Farms",
            location: "karnataka",
            locationDisplay: "Karnataka",
            price: 1800,
            unit: "qtl",
            minQuantity: "5qtl",
            rating: 4.2,
            reviews: 45,
            organic: false,
            badge: "FRESH",
            image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600&auto=format&fit=crop",
            popular: 81
        },

        // Spices (3 items)
        {
            id: 20,
            name: "Organic Turmeric Powder",
            category: "spices",
            categoryDisplay: "Spices",
            farmer: "Spice Hub",
            location: "maharashtra",
            locationDisplay: "Maharashtra",
            price: 120,
            unit: "kg",
            minQuantity: "1kg",
            rating: 4.8,
            reviews: 92,
            organic: true,
            badge: "ORGANIC",
            image: "https://th.bing.com/th/id/OIP.fNy4XeXx_M6iXeo2OQfeIgHaHa?w=191&h=191&c=7&r=0&o=7&pid=1.7&rm=3",
            popular: 94
        },
        {
            id: 21,
            name: "Red Chili Powder",
            category: "spices",
            categoryDisplay: "Spices",
            farmer: "Guntur Spices",
            location: "andhra-pradesh",
            locationDisplay: "Andhra Pradesh",
            price: 140,
            unit: "kg",
            minQuantity: "1kg",
            rating: 4.7,
            reviews: 78,
            organic: false,
            badge: "HOT",
            image: "https://th.bing.com/th/id/OIP.xBMIX9quDXh8R0R1msKKyQHaHa?w=211&h=211&c=7&r=0&o=7&pid=1.7&rm=3",
            popular: 89
        },
        {
            id: 22,
            name: "Coriander Powder",
            category: "spices",
            categoryDisplay: "Spices",
            farmer: "Madras Spices",
            location: "tamil-nadu",
            locationDisplay: "Tamil Nadu",
            price: 90,
            unit: "kg",
            minQuantity: "1kg",
            rating: 4.5,
            reviews: 56,
            organic: false,
            badge: "FRESH",
            image: "https://th.bing.com/th/id/OIP.UNmBG4W4cJ7dMA1O_0hjAwHaE8?w=260&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
            popular: 82
        },

        // Dairy (3 items)
        {
            id: 23,
            name: "Farm Fresh Cow Milk",
            category: "dairy",
            categoryDisplay: "Dairy",
            farmer: "Amulya Dairy",
            location: "gujarat",
            locationDisplay: "Gujarat",
            price: 60,
            unit: "liter",
            minQuantity: "10L",
            rating: 4.6,
            reviews: 145,
            organic: false,
            badge: "FRESH",
            image: "https://tse2.mm.bing.net/th/id/OIP.l1Y3spDeFxMkmUEaFBabFQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
            popular: 95
        },
        {
            id: 24,
            name: "Fresh Paneer",
            category: "dairy",
            categoryDisplay: "Dairy",
            farmer: "Amulya Dairy",
            location: "gujarat",
            locationDisplay: "Gujarat",
            price: 200,
            unit: "kg",
            minQuantity: "2kg",
            rating: 4.7,
            reviews: 89,
            organic: false,
            badge: "FRESH",
            image: "https://th.bing.com/th/id/OIP.bmUHO4yWWHjMYeT6jV5NlAHaE7?w=280&h=187&c=7&r=0&o=7&pid=1.7&rm=3",
            popular: 88
        },
        {
            id: 25,
            name: "Ghee",
            category: "dairy",
            categoryDisplay: "Dairy",
            farmer: "Desi Ghee",
            location: "punjab",
            locationDisplay: "Punjab",
            price: 550,
            unit: "kg",
            minQuantity: "1kg",
            rating: 4.9,
            reviews: 112,
            organic: true,
            badge: "PURE",
            image: "https://th.bing.com/th/id/OIP.lY2uF-bfSENZdaSjtL7nswHaEK?w=292&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
            popular: 96
        },

        // Equipment (3 items)
        {
            id: 26,
            name: "Power Tractor (35HP)",
            category: "equipment",
            categoryDisplay: "Equipment",
            farmer: "Equipment Hub",
            location: "punjab",
            locationDisplay: "Punjab",
            price: 450000,
            unit: "unit",
            minQuantity: "Available",
            rating: 4.7,
            reviews: 34,
            organic: false,
            badge: "HEAVY",
            image: "https://cdn.vicky.in/images/tractors/new-holland/3510-35-hp/new-holland_3510-35-hp_rotavator.jpg",
            popular: 88
        },
        {
            id: 27,
            name: "Power Tiller",
            category: "equipment",
            categoryDisplay: "Equipment",
            farmer: "Agri Machines",
            location: "haryana",
            locationDisplay: "Haryana",
            price: 95000,
            unit: "unit",
            minQuantity: "Available",
            rating: 4.5,
            reviews: 28,
            organic: false,
            badge: "LIGHT",
            image: "data:image/webp;base64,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",
            popular: 85
        },
        {
            id: 28,
            name: "Water Pump (5HP)",
            category: "equipment",
            categoryDisplay: "Equipment",
            farmer: "Pump House",
            location: "maharashtra",
            locationDisplay: "Maharashtra",
            price: 15000,
            unit: "unit",
            minQuantity: "Available",
            rating: 4.4,
            reviews: 45,
            organic: false,
            badge: "ELECTRIC",
            image: "data:image/webp;base64,UklGRrgbAABXRUJQVlA4IKwbAADwbwCdASrlALcAPp1Em0mlo6IhKxUsULATiUAazJ5az5Y91bygZjt8n3/3veB/tf6lvNp9KH9834Lek8g0l+8Uv4PhL5S/iv7p6J2Tu0z7SJ1v5/v5+POop7c/3m/R7t/ovQU96fuX/c9I78jzi/hf9P7AnDD+uewT5Qv+35lvsf2GVlEAugUJ7+CENlRBmaQPx/YGS8BEqIf2qEIabfUf/V2H+x9XgzzEyloPfdm+/Feuv02FcE3p55aGpvVZDWcMEsiD0lo/UKxEkNRty1b82IvjXXw0elpQlTeHt9wcQYG37aj/5ptX4/SzdgcwdBVGAEpEHf9dQpmboRAgwb/c+uQeCaBhyQXJSfPd/v2IXb3m6dZMQYsJoYiO0n5QIf9q9Eyu8BiChlbouMs6AJ4AaAU586xXXqig4kYvzvKNO5eguR8n3m6Er34vrDe/aVPKm5ZqMXnEdS3uM7CP5uf+GxAevb/xrvYm5zjSAdthVQhgnZFgO+Sxzd8yV1+ElVGOvusi/ra3D159oqWqHMlcK+V7w6dVqIS9Y3LR5ZuLggvD83u/gSr8v0XN65B7EXp+s0XGju9ECzan2c6kUd4D9sEnLabPFU2L+6AX/BUoTbINZpoC5A0V+S0tNZi7yBDgRkO2kLD7ZzzMgmiodSXq16JvcJIh+lFWk/3tzATI+ZnS+e46ZN0r1/15bPQtyJJfwZzvyf9XgjAhU+3Dhr02oOFySYqEWH8jl90MQtnNXjxjHC21A72+by/MPHt7017f4X+Ko8Z4HBPNZGX2emd35z6ATGkz/Ps4fDsYO4kJCGD56/h31PJwiND1OSuAtthbzF/AZ/x2jVmCjl+5rA2YyuEUWu/dJTQ4nej4w6qz07FjdPpjD1Z9UHFy2giqhtwPrneFdSqJGvwFvwKzCXXX4oyTeyS9g2kj0tVI/ZFjfO/yFL5Og7rziEvJTD8b6B7ZgJY4b8+XPltb8CrqVeTKXQ8dC1w/lAFoq7KmqnOVXh3mDG+L/6li0ul6Ft3UvaoODFOv3hhcDBw7B9YSYDkCC828z130xLXP668uPH+j2exCaSC/9HxFLFxjbvlIY5Cl1O/GnvbOy6+3PBQHZzIp4lwsYL8p1YQFkcLMmiL7AVkU/Wy7qYmVR3Vv0gQ+LPOCnE9TWWzTDPGEmkFKkwMZRYinO4cRZfBAzUracTpRvXq+duAiqKWAAP7/dwQkHx19n4GwH4eJtLkcIzkbi4wrM8/FogSH/abl65yR7I5j7rIeabScr4bZrzeSz2LQYyBZry63zDYUIlranE/Qo6C/r5flWDSTLQJAamG5/JDPtFClwzvAF/CSRGZvo9BCSx8x0aE2rRTkXz3Yq1f2dxNpmv/Su9bgkMfpkWD3pahTaiCrHG0Z0/cmJm0jIgS1Lj43H95+nIfhegYdPqGVsdBxfab4Oh7gf7ApfCh7F3yzRP1Sn8HBubjDhFv8LTMN2VHFR9G1/wjZ4Wky9gHw4RhdlHZmesgC+jC6YBaeGCEXQNVcKu8W2zljuVI7lpLs536ImjTcYiqbN8VzqBjUwvk3nQt2ML0aC1JUuYCumpyEvfhfcDn0jnt1sMmegnTM8TvZEl0TCchmK/sshl9/V5jC//Q7qact7aI9Ww5f5eoBllTqz5FXe170zI0g5/gqmsBJjUzC5/Un/6pGwlonmOupohCMILde8QhU2eJFWM8Jig2bax8Nj/ee2c0lONQ8ZTeU9TwTEQkN4aKd6mVs4GfHqQlhphNuqAzfjx7RQBR7z7MXJtx58M1M8J4UNKJTtpFfImtwa/H1dVUB5gknWncaZ183rsZrS7Qa49Rcmz7CfqXuM63somLFrqY7qGi4FBWewV20gHXhU7USn/8HqQevMU6KlvzwgygVlWwKopkz0iZvY4qRnYJ0zjJLkWkalPfR3GJyyNMx08qHKriCpSs9JtH8HrwaLf/imHjitpYH82AOizRKsRrLQPM3ctn5kq0epo9IyTU92b7LHLwMzmgXNjnS3Qw3tW5iw8FVH0EY28+uHQjtFU4FOMHqBA/W71Np4DewPxOxehlueFh5aWPdkWjbW9hCeEk5fvi+ob1mRoCO7D8JD5A+0u/UA9dfguOiNxl1x3Tj9/ukNuIWwjAz4XvGgWC+dOMxagyciI1S8tJZs44rS4QaTmwCJBFQZbBVaEVG+rlw6NfrPGDcH9E9yXa6XF13wT+mdPzEgF47f9mqydCRECC3zV9wXBOm1c68y95677QFfKeUMuDwlYtCxmDiq9+WAt+JhqyMzcRznLHk0YeuyO9YXDpy5FL9j5wN5zY+VM2ZxBy5GvBD8Unsg9fzvVm/3VkduEEMbdIYvxAuVoMPv9LsLukPFWm/KQ3b1qTO+KGKh+ZVa8U6sj6emxNM7QMvfFR/j5l296ycxgXoLyOnBaIdM3D6wGrz6b9VsI98kbsdNg8+itB9jA6VGyVLFnGbODjgBkwhKLTkqA8T5mF7+IPyZmg0hDgukv2jgZBP2Ivx+VjcSpQWUDyLPs+scgDonltA41G8b3t+g7+irw4LcGFjS1B4GUtHFO940j5sn4wxhUtHKy1EnNE4AAFFO63l5SxhUrxFVqu7SFZq0Jf3knv5wf+LCsY/TyuzigmlWM0IVw5Iomz2Kr0FOuN0izY+CZBximhtSLnyK4M/8xLv2P3LpQyV00Ag2eshn0y7j7xqwBBit8jneuRofVM6E3qKzltP0vjW+L4MZYZKKUlqY10vWiJ77N1zScqibWRJhh9c7aYAM5XKq42/PfltOaPSWh8bjosh6xnz7ss6OGk4je2luGVvUF+7otCfe6XWx+eEx9qupMKtUuLWH5+ehX/tY126EP5Pz/U9ZZsgVPlBk3O9SvmlZbH4HbvXy2WigpsxGCKsdVG9UpjVbfoUseN8EYAMA7gfUOK6ZLKXU+HwVHANqF/HCIyEms71r2pYdCdziiLLr9lJQAFh4srcKOXWy5vcX2FD1yppjTqyLVgVnF4cYnj0dartIa5mpre9uQqYNCc5g1/plLwDMsJxKTYL89XrIzVTdFh7UF6RL34v3gMnHidvRC6RMrRfmMW74vQb4L59txEQ2ltgDYAnZ2C2o1MukXlftolLUpw9IQU38UMA5I7b20pRTjSTEB/P9OQ/oFgbgHij17KUNcFQcM/c0F7Oz0stdSw0UZYznFRzgTYjY/uAahT+L8D2tUou86PduAXZYvK/G54ezHgQSRd4gp3zaxfz1S9cNwqEDvan8e/rb+QGwFe2gsgJH5CfDS+WImG9GMMFvpinqBlh49oz+CLzk+jUxVrJWoFRmcRLwQuEM2w8t/8LXVCJAD3Mw5hyGTP8Gfbzd8a3xQJ0mZsBNQ67E+L5EwqBoOaupn55trhd0kQJmdxTf4Ztc0DfCBNBP2b1hRejs23mkUv3nFpso/AWsOgwthNhFfqqFWJibtC55fWiFgZqRZ3Cy+fh0CWLsBxd76Ttyk77K/AAxFLZ/lILpzPNN5csv1iLktT8p6o4sA7zozC2ZjRy+YXkmWAI98JU4V184zwPi7uGh6VVZ9on+J5WsjvdOhKEmz3ztVgdV9yJ8m/epunTvdjD5/mOqzWNmY+Qobg7+ojelFO2DtTjxWuKGKsrL34JjMtzqcTGnJysaYaMWI+rhzMuxBWnldyo5V3CYEqvtM+2vOsdNMvD9mAblUXldE140TawDZlhZPmqfqTuLsR6ttvSQi0gyA3G8gO8tdRz97AC9uJpl4WE4b1OSLC8XaPDGo4qKkXGbnwE471I+5tln2Lk/sHbUG9bPA2VaEU+W6kX00ijWe+WwBVQELq0Cnh5r/adbXsyLMUrNY9dKgDX7di3X6fdYsbldBbtyiw62cCulSxGP3RKfrsquQlv8unM8wZUGeax7wEIvjBN//oTSvUAAlJfwfs+zXXyLn8ZMjTVx0jFMqjBkF2a+OmtTnMeIcX8MxEBd5mu7Y1mNC3ME3QY0DlP4fqlZoLlz2BKfzKtO7Gy7Jd+bFqv3Wx1aiE5LPejALsNcRV7q3lA2adEBsEmOX+/GpRM3L1Qh27sXyqDFcYso96HPgW2xRenC2Aj88G7fhi9kduxtRyxjPsR5j7YOgrt+GuhG8wn9zvWKHbz5DcTUuncHepEhrkzIlzGu7kZAdVNqyHVGtOgxt6ekXDT6RB9sPMQmBLXkQq6hj7iCcePPPcsShn6dsfCw+ycRuhrqOKzNp+rmmII7yvC5mKpjIkZeEqAMAWK5omD5aOBjY6aEdAK3BNJEXMvUn5heFquyym2qKpWVELsfQvwUkm8veQD2sTjb0Z7Zr17bmA4jt5+EHDFJJMeS2ln8t9F6ByCBrZbfquFO4DoleFVEFGOMVbhxuki2CUyWgQ8e3OXZuV/ExGgyQ/g6v/scyRuhEJYU0qNN3LObx2+jQN0MGL2KU0ZCF13/E9BnpCT3/Es9ZQRwsBCc/ljC4BXx6n1UCtZGOWverZiMMpsNGJG4jQeKNIYFtN8e23T0imj98YbFSqRBbOsrbJua7TSMazFFtj+cLoAUu8bMsnTKSldmTYjt/awcc0pWHy/vq9WN4p/b5UpFbrQ8fv3vQOvJXwlButFVr06A8w/aDJlC5zrtv0FqDK5WfutJwC7EUv+/Iw8hbufvSBXH3ZN7GO3krI+/vIhEaTHxm/ZwwMb/+6SGNe3MpkaDnlFnKFuSyhBvxyWmccIQPBNk68JMeij0vbjDDhSfL8wuhjjjEXoqVC1FFzjIjiYg7GLpiS4W/hU5IHmGmJiM1bDaPSSTXVVOUZ+UVS+CWNgdem/tZo68YkkjrF5iGFtS+ftstwTM1njiecAlbZ3nF6j2PWiHR65Q3IkjzxV1eBfgS7jhcpUI0qvebiOx9T0PgbY4o/8/AAd1ZyTuPBVrhk01BMzyw8gHze7P2EMaKooU17h1QrLh0Ro6zBmvDbHfIrtiAxgtdVXW3T9oCHVS87A35eJhvFGOEXjh1XUjxouDhvgRUTr8JJjmfG8pkJzjL4okrhinkIAiAYQEJ4qcdNI7Cm5pqPSKbkJHs6BDEKc8mZeUefbSUOiKRogXcTaylUt5d3xeJ/8MS6NtU7qHbDXCpa2FfMIFFVYOd3WVm146NQGFKGxlDgzgn2USKnS3Rsuc9JhefJkejzpP/WbatKH3D21U37VqBdIhl+4nfpCRPw5aRuop9zUTh5tnNR4+ACRPlXeigPz1PolYeSGg8+htqTSw5UiHt/7CS9JY0tYkbOOqutKAGh4PCHwwCpDJIsUsdE6Gy1otB6H6O61yeUMam1zA8Jwec8HyRx/AUKMnXtJZY6xX5rP1VA7jBCyJo81CPqFcUbKkewzEuEK5dgIEY4rVnuCow3nedSrZX/6L42CO4/OqKRKZBmZ4VM1XPlpprp7PV7rP8MrdGASwj5G42KRUKaviJIVh79ItKO88Y9KZe4lUxQu6excjqX4JzT8qZ5SosQmxKXMNe61tQVPdZEkfnwd8bkDEI/zbPy5FLmqnvd9vEHbKWgOX9XZIa2aJ6Gk6B3dzDlfFd6YIBGqrYclpRUrhUL/YSOE8QXOoyAofCPzvzu8ktcd0E9+LopbOQce8xSxM3Cotb+QbgEH3RgF37iUh+H7YfMdQkroS/DgfL8gvhe2LUg88V+yl2igcMLTXFeNBvvhW3cvidhNR3/1yg5HMLhtN0bjvN/jzyTYrZDT2LjS6xN7mALq3uoWSPH5EvDpQH8jeuZ7TbOvY5GVVNbqk6aTG3tgo5PlHhNHE/5mAGsCATBNZtRhFynKbuysccFswYrtzNdYs7nGnyYzl+P3HerCVzl5qy8vdfT3U3R32n9wCN/xr8pCNsE/G9y11voc8RJqNW8M9P+AZsypRELm+ghLKlCOKHeLoRY5Hb9Jc9qyQwQaP8RNyKKxUeZxp5Gzfs2sYmWkW0bNOxvRWAA3LJD/FudZxckXH/fujkaKot1A1aU7TxKhcCgwKdvMSkxRYWqIYx25gPg/qdGq8iGP+XL0WQLoPq5rLlbsKfZbAMqQqcKfQMo/KLL1DregLbkB+aw4AQ0SwhwWYubqS1bQoJAEBkY+jFLVO+fSP1/GKDaVdo8OufdwO6jn6wpMRo6O/W7E6D8U6DuT3iGkSGT1wn/QJcdoOWGepcogGBM8pBBZ3UayDAPRsvUQFDTxHF765siaP16zXlNMZenhKfAVunlxfSGWBpsNxJGlDHaRDcTMzRYH7HEk0NcxG4LJap6v2XYdPbwbHrmYd+yi2i0HLCWEv/wThLtiC9XykMzDgu/0BQCC0qwauqo4k39QeTyeIBnQc0wwphOcs4Sfk8kk2vg6QM48ENJQPm/o0ERoYOzNsE3Fa2etafuXPgYxc0cj+l3Zv7CwzN1j6cXgj+opvlTMeD3t8xRevmJejibeovFd7LoD0CxV5pB7BiNKim4FCE/FhGdc1W2pOq6HMjuHyZzFQwbGf7NY3EY1JQ0cwU+4JcVqkoRAwPipNt/qH7Coaq7Zt1NFTkVkaxf7+w+FyzR0V6t1xK8SXAEtViDKo97Iqco0OTrEP11iEzR9KpdgTBTJZk2mR22IERuvBiVI3WrmY6OyhWEmVm224FagXjKd4jhLLbAc3Tl+rwoF8RoGKuhTqM+dY/m2heS6gGUSx1NPiTYTiZ3KhuO4XU+XQx2JeLo4Qgiz2IJAu3bfVrw/KMMd3GpMdS9bzff7FT7lD7/FO6WPt37Zf4XIYMJBJrYObGfcgKtQoSu8AXhpz5R9CIdSlW96V0MpD+FFyVMZnPeltudQRF5yzL+HMW70UPQsWV0D8SzT+PDHbz2Vn1GcXTjxnlouOAZanru/1Xwq158+S6WSz3yXk2us9pil2cEmDVq6/9myHPsrI2i8wq+09vwMoEUj95mk2fpCqfqK3sT/HwBsBjGLBLvaljcI+VQ5uMrCbTSPyGYJxKIfHegSBzTU9v/rV9GS74isiiwuXqfsqBGdQ7lzVaxaOKzLy1aWwY2hGzzNbJwE8LPm4rinARPVChIjcaw4IL6FGD9+fOv6/xRMP65j0d2VGcwJ2fv9uryyn408TAwK8yRUQF7b/uVmw1w5aajxVXQBNzucO2kiTS37G0HV2C9Q1wumE3ptJpcc/AuDIzB6K0UvjPQgh/aD0M3b0YgIez+OmAVFDaBbmFEaqcSfx6zYms0faTctaCRggSmLkjY/x6CIG6bLIUjRZEWwqv2zLZbPNG+cLjKSEs7K9dEAB7KctwtYCICUVGP7h9BzaamD0RQmzOB4OtJIsOs4T57g0QjOgEH5YAX0UlYePYfk6ICZ9i4lEzBPcrb6UrcRCf7JmmkArX7n/VwBBiy8GYk2o03/HVc9Y3uaIWFGIvtMs4GFWAB1H/bN4Dx3lDIFbH5jpAujp5LerSZOag89BtFgrFNe/biUW0e67MYd901EZjlOutUY8xSAK+giJ9z5HwOBNyQZ99AbWShbzNohMRs+EXMwy0wZ3+e9tcN7YTtKA6hwriaZdLY0gtlhSbMsM80Y9oxUV2Ssf/kGGsr8gTOYPuSmeFhg8M7dgGJPPEqd2XPOTp6NV7q7can0JM1gjardwmkSNhsVS1Ey7u3R6SXW4Bu7TeWc8BLMkMbs9X8bl1u4i7jPiW59oR70+dXznsphJjjMMU4rLq80sY2uuLIBxiHY4igOeIjFIpD08DGwqDiz/5AgH2EgwxruEzFFZPLn6yIG5XwwRFFJhi/VjM2MUU3yctry8ZZJ1JnVWcZz+Ylm0nkK9B5uxMyjGuAiBv+bg6f++cb/SQwjK198IcAOltxbs84cXbDfCgsi/lqz7TUdXIM6ElPDqtnXdiOBN09o0umnL66vJvvfuqSpLtIaZ5vHojEOla8KUd0oAkdjFRjS8sRFil+nXeuzMgxEPW7evhs/lG2m4PzWMLyzNYz4QD8jXGUGfNsbWQkCalvBjfjmTWFSmOwxcOnWchQNyVaPu3SRn/1VINBSqU93sLJEmeG1PSRrH6wpUj5sWpqeNMyyLnYkITtl0I1e/WDDCF8ahgviJnncb2m5ucicPq3f2+osbj7ZVrF6Hq80ETNw49Zibst7Zp1oiYCtxRRPxb2+/qIzQy6DSXoMrdadBtT89xfPZAaRvCVC8Kd6EdLscFu1R5+GH4NKQFO5VltUnwdUMSWxK/jc2Xu1t9LZ42uRoCWlUwADLGJsdZqRGf3i0HsloKrwyZ9AqdPJZEs9wVqP8o+vLmWjgBU3BBfRNBdTyUaGYpQh0NH55bQvLxW19xHbTDiFj4w42mnSeB4rES2/w1sR7cuGsvK/+UivrgsVwL75CYPuR07hMdhgA2pTl1sub20d1tFYPx9kju0gTrXUtEz0AWZ/tiybPRR/zX7EJDccP/hqCNvAvVaa9J7lRxMAK13KMzLt62EpOvb1gH+BC52VDLmhUKN9joEQdLqA2txZQDAABwAvUaXxbZ1VoyyJKnvTSoYK1smdREVUXxF4oNuFvkXw7kuxO3g6OQ1IN/ln9BUPSyqJMEkPP6Sfn17g7xlNB6X8o/gmq+KftUjwewMGBUZ6IJ7yGxGHOGr9xboOyASTjmMCoYsLSqAkNL2Sr9aTwzznmrhpiakAdLxXt/AdwV91PZ+9UFA1d3SKerVoaqsECme68XASpJ5AXOz04ZFr4e2dRv9L6IREZH2z5QfP3goLgpXvndCFG7/YygwAIlD54Crhf57ctVeP9tynSZZ+R70NgCwAhzSrZPEtOcBXd1KBNJum2DfEn5T0iUYvQavOoBY3/dz5FKkpBuJH82q80Hzrc/zfnqdA+RfuH0srzE4+FglzcYlRJzH184jM7XKwedFI7+9yF6zJW3JKJiZ+B3/LmneiVNUM/CGTAoHaIVCNV6ofL0+NzIXRNsOwHFGT1iD/ctb99Ws5JWZVT/p7AH/f2zKDD6pwpU13Y99f5r1dSW7WRkjWJv5KXVwPePF4yisk1Abnne5BGBd0hhGwv8Ea+als26HRzUIFsfldaGTSMK/x9BdzD0/1BZW6aum+IlBbQs1W0KYCXbG1iibAkYoOLkZO5z8q29xo43/91Ghux7G9O8AlZBYJJFIFEnA/jp395f8UQ6Wf/0kD14tIxJUq94ALo7qtXb0w6JLKMYC7KhdTyXKriHyPQqE1ATII1i3G41LVlmbs6urmWFrzZ/bzn8YPhhJXwPzGb1YS3+QZyEq6Co8lUscvNbVzNva/L2epyT2grNYW5tlBhUhf62j6TR6rQHBX2V6Qd9DQI/EUrgeGRrbgUWIXuKUSdpTuAp3+JgmxK4ASRrmNhiLAsL1uCB6jic84auAWoHV8fJa6002rkU4h6y9tDb3larTcx3g6iCQ1KRA1QI6NDCbKc3geT8wwLxEAqznm6nghCHzhKamYE/RSycE+mKtopK+oXkZiBqNVMeGG3o11Fm6biG0hCL/P/loyRAiaY5xmbJss4wAAFHy60iQQAAAA",
            popular: 82
        }
    ]

    // Categories with counts
    const categories = [
        { id: 'all', name: 'All Items', icon: 'fa-store', count: products.length },
        { id: 'vegetables', name: 'Vegetables', icon: 'fa-carrot', count: products.filter(p => p.category === 'vegetables').length },
        { id: 'fruits', name: 'Fruits', icon: 'fa-apple-alt', count: products.filter(p => p.category === 'fruits').length },
        { id: 'grains', name: 'Grains', icon: 'fa-wheat-alt', count: products.filter(p => p.category === 'grains').length },
        { id: 'spices', name: 'Spices', icon: 'fa-pepper-hot', count: products.filter(p => p.category === 'spices').length },
        { id: 'dairy', name: 'Dairy', icon: 'fa-cow', count: products.filter(p => p.category === 'dairy').length },
        { id: 'equipment', name: 'Equipment', icon: 'fa-tractor', count: products.filter(p => p.category === 'equipment').length }
    ]

    // Locations
    const locations = [
        { id: 'all', name: 'All Locations' },
        { id: 'karnataka', name: 'Karnataka' },
        { id: 'punjab', name: 'Punjab' },
        { id: 'haryana', name: 'Haryana' },
        { id: 'maharashtra', name: 'Maharashtra' },
        { id: 'gujarat', name: 'Gujarat' },
        { id: 'up', name: 'Uttar Pradesh' },
        { id: 'bihar', name: 'Bihar' },
        { id: 'andhra-pradesh', name: 'Andhra Pradesh' },
        { id: 'tamil-nadu', name: 'Tamil Nadu' },
        { id: 'kashmir', name: 'Kashmir' }
    ]

    useEffect(() => {
        // Check if user is logged in
        const userData = JSON.parse(localStorage.getItem('user') || sessionStorage.getItem('user'))
        if (!userData) {
            navigate('/login')
            return
        }
        setUser(userData)

        // Load wishlist from localStorage if not already initialized
        const savedWishlist = localStorage.getItem('marketplaceWishlist')
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist))

        const savedCart = localStorage.getItem('marketplaceCart')
        if (savedCart) setCartItems(JSON.parse(savedCart))

        // Show welcome toast
        setTimeout(() => {
            showToast('Welcome to Marketplace!')
        }, 1000)
    }, [navigate])

    useEffect(() => {
        filterProducts()
    }, [currentCategory, currentLocation, searchTerm, currentSort])

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('marketplaceCart', JSON.stringify(cartItems))
    }, [cartItems])

    // Save wishlist to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('marketplaceWishlist', JSON.stringify(wishlist))
    }, [wishlist])

    const handleImageError = (e) => {
        e.target.src = 'https://via.placeholder.com/150?text=No+Image'
    }

    const showToast = (message) => {
        const toastEvent = new CustomEvent('showToast', {
            detail: { message }
        })
        window.dispatchEvent(toastEvent)
    }

    const filterProducts = () => {
        let filtered = [...products]

        // Category filter
        if (currentCategory !== 'all') {
            filtered = filtered.filter(p => p.category === currentCategory)
        }

        // Location filter
        if (currentLocation !== 'all') {
            filtered = filtered.filter(p => p.location === currentLocation)
        }

        // Search filter
        if (searchTerm) {
            const term = searchTerm.toLowerCase()
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(term) ||
                p.farmer.toLowerCase().includes(term) ||
                p.categoryDisplay.toLowerCase().includes(term)
            )
        }

        // Apply sorting
        switch (currentSort) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price)
                break
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price)
                break
            case 'newest':
                filtered.sort((a, b) => b.id - a.id)
                break
            case 'popular':
            default:
                filtered.sort((a, b) => b.popular - a.popular)
                break
        }

        setFilteredProducts(filtered)
        setCurrentPage(1)
    }

    const handleCategoryClick = (categoryId) => {
        setCurrentCategory(categoryId)
    }

    const handleLocationChange = (e) => {
        setCurrentLocation(e.target.value)
    }

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value)
    }

    const handleSortChange = (sortType) => {
        setCurrentSort(sortType)
    }

    const handlePageChange = (page) => {
        setCurrentPage(page)
    }

    const handlePrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1)
        }
    }

    const handleNextPage = () => {
        const totalPages = Math.ceil(filteredProducts.length / productsPerPage)
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1)
        }
    }

    const toggleWishlist = (product) => {
        let newWishlist
        if (wishlist.some(item => item.id === product.id)) {
            newWishlist = wishlist.filter(item => item.id !== product.id)
            showToast(`${product.name} removed from wishlist`)
        } else {
            newWishlist = [...wishlist, product]
            showToast(`${product.name} added to wishlist!`)
        }
        setWishlist(newWishlist)
    }

    const addToCart = (product) => {
        const existingItem = cartItems.find(item => item.id === product.id)
        let updatedCart

        if (existingItem) {
            updatedCart = cartItems.map(item =>
                item.id === product.id
                    ? { ...item, quantity: (item.quantity || 1) + 1 }
                    : item
            )
            showToast(`${product.name} quantity updated in cart`)
        } else {
            updatedCart = [...cartItems, { ...product, quantity: 1 }]
            showToast(`${product.name} added to cart!`)
        }

        setCartItems(updatedCart)
        setCartOpen(true)
        setWishlistOpen(false)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    const removeFromCart = (productId) => {
        const updatedCart = cartItems.filter(item => item.id !== productId)
        setCartItems(updatedCart)
        showToast('Item removed from cart')
    }

    const updateCartQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) {
            removeFromCart(productId)
            return
        }

        const updatedCart = cartItems.map(item =>
            item.id === productId
                ? { ...item, quantity: newQuantity }
                : item
        )
        setCartItems(updatedCart)
    }

    const clearCart = () => {
        setCartItems([])
        showToast('Cart cleared')
    }

    const checkout = () => {
        if (cartItems.length === 0) {
            showToast('Your cart is empty')
            return
        }
        setCartOpen(false)
        navigate('/checkout')
    }

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0)
    }

    const getStarRating = (rating) => {
        const fullStars = Math.floor(rating)
        const halfStar = rating % 1 >= 0.5
        let stars = []

        for (let i = 0; i < fullStars; i++) {
            stars.push(<i key={`full-${i}`} className="fas fa-star"></i>)
        }
        if (halfStar) {
            stars.push(<i key="half" className="fas fa-star-half-alt"></i>)
        }
        const emptyStars = 5 - Math.ceil(rating)
        for (let i = 0; i < emptyStars; i++) {
            stars.push(<i key={`empty-${i}`} className="far fa-star"></i>)
        }

        return stars
    }

    // Pagination
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage)
    const startIndex = (currentPage - 1) * productsPerPage
    const endIndex = startIndex + productsPerPage
    const currentProducts = filteredProducts.slice(startIndex, endIndex)

    const userName = user?.name || user?.email?.split('@')[0] || 'Farmer'

    return (
        <>
            <PrivateHeader />
            <main className="marketplace-page">
                {/* Page Header */}
                <section className="page-header">
                    <div className="container">
                        <div className="page-header-container">
                            <div>
                                <h1>Farmers' Marketplace</h1>
                                <p>Buy and sell directly from farmers</p>
                            </div>
                            <div className="header-stats">
                                <div className="header-stat">
                                    <div className="number">{filteredProducts.length}</div>
                                    <div className="label">Products</div>
                                </div>
                                <div className="header-stat">
                                    <div className="number">{wishlist.length}</div>
                                    <div className="label">Wishlist</div>
                                </div>
                                <div className="header-stat">
                                    <div className="number">{cartItems.length}</div>
                                    <div className="label">Cart</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Cart & Wishlist Tabs */}
                <section className="action-tabs-section">
                    <div className="container">
                        <div className="action-tabs">
                            <button
                                className={`action-tab ${cartOpen ? 'active' : ''}`}
                                onClick={() => {
                                    setCartOpen(true)
                                    setWishlistOpen(false)
                                    window.scrollTo({ top: 0, behavior: 'smooth' })
                                }}
                            >
                                <i className="fas fa-shopping-cart"></i> Cart ({cartItems.length})
                            </button>
                            <button
                                className={`action-tab ${wishlistOpen ? 'active' : ''}`}
                                onClick={() => {
                                    setWishlistOpen(true)
                                    setCartOpen(false)
                                }}
                            >
                                <i className="fas fa-heart"></i> Wishlist ({wishlist.length})
                            </button>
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
                                    placeholder="Search products, farmers, or locations..."
                                    value={searchTerm}
                                    onChange={handleSearchChange}
                                />
                            </div>
                            <div className="filter-dropdown">
                                <select value={currentLocation} onChange={handleLocationChange}>
                                    {locations.map(loc => (
                                        <option key={loc.id} value={loc.id}>{loc.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Categories */}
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

                {/* Products Section */}
                <section className="products-section">
                    <div className="container">
                        <div className="section-header">
                            <div>
                                <h2>Fresh from farms</h2>
                                <span className="results-count">
                                    Showing {startIndex + 1}-{Math.min(endIndex, filteredProducts.length)} of {filteredProducts.length} products
                                </span>
                            </div>
                            <div className="sort-options">
                                <button
                                    className={`sort-btn ${currentSort === 'popular' ? 'active' : ''}`}
                                    onClick={() => handleSortChange('popular')}
                                >
                                    Popular
                                </button>
                                <button
                                    className={`sort-btn ${currentSort === 'price-low' ? 'active' : ''}`}
                                    onClick={() => handleSortChange('price-low')}
                                >
                                    Price: Low to High
                                </button>
                                <button
                                    className={`sort-btn ${currentSort === 'price-high' ? 'active' : ''}`}
                                    onClick={() => handleSortChange('price-high')}
                                >
                                    Price: High to Low
                                </button>
                                <button
                                    className={`sort-btn ${currentSort === 'newest' ? 'active' : ''}`}
                                    onClick={() => handleSortChange('newest')}
                                >
                                    Newest
                                </button>
                            </div>
                        </div>

                        <div className="products-grid">
                            {currentProducts.length === 0 ? (
                                <div className="no-products">
                                    <i className="fas fa-search"></i>
                                    <h3>No products found</h3>
                                    <p>Try adjusting your filters or search term</p>
                                </div>
                            ) : (
                                currentProducts.map(product => (
                                    <div key={product.id} className="product-card">
                                        <span className={`product-badge ${product.organic ? 'organic' : ''}`}>
                                            {product.badge}
                                        </span>
                                        <div className="product-image">
                                            <img src={product.image} alt={product.name} />
                                        </div>
                                        <div className="product-info">
                                            <div className="product-category">{product.categoryDisplay}</div>
                                            <h3 className="product-title">{product.name}</h3>
                                            <div className="product-farmer">
                                                <i className="fas fa-user"></i>
                                                <span>{product.farmer} · {product.locationDisplay}</span>
                                            </div>
                                            <div className="product-details">
                                                <div className="product-price">
                                                    ₹{product.price.toLocaleString()} <span>/{product.unit}</span>
                                                </div>
                                                <div className="product-quantity">Min {product.minQuantity}</div>
                                            </div>
                                            <div className="product-rating">
                                                <div className="stars">
                                                    {getStarRating(product.rating)}
                                                </div>
                                                <span className="rating-count">({product.rating})</span>
                                            </div>
                                            <div className="product-actions">
                                                <button
                                                    className="btn-add-cart"
                                                    onClick={() => addToCart(product)}
                                                >
                                                    <i className="fas fa-shopping-cart"></i> Add to Cart
                                                </button>
                                                <button
                                                    className={`btn-wishlist ${wishlist.some(item => item.id === product.id) ? 'active' : ''}`}
                                                    onClick={() => toggleWishlist(product)}
                                                >
                                                    <i className={`${wishlist.some(item => item.id === product.id) ? 'fas' : 'far'} fa-heart`}></i>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Pagination */}
                        {filteredProducts.length > productsPerPage && (
                            <div className="pagination">
                                <button
                                    className="page-btn"
                                    onClick={handlePrevPage}
                                    disabled={currentPage === 1}
                                >
                                    <i className="fas fa-chevron-left"></i>
                                </button>

                                {[...Array(totalPages)].map((_, i) => {
                                    const pageNum = i + 1
                                    if (
                                        pageNum === 1 ||
                                        pageNum === totalPages ||
                                        (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                                    ) {
                                        return (
                                            <button
                                                key={pageNum}
                                                className={`page-btn ${currentPage === pageNum ? 'active' : ''}`}
                                                onClick={() => handlePageChange(pageNum)}
                                            >
                                                {pageNum}
                                            </button>
                                        )
                                    } else if (
                                        pageNum === currentPage - 2 ||
                                        pageNum === currentPage + 2
                                    ) {
                                        return <span key={pageNum} className="page-dots">...</span>
                                    }
                                    return null
                                })}

                                <button
                                    className="page-btn"
                                    onClick={handleNextPage}
                                    disabled={currentPage === totalPages}
                                >
                                    <i className="fas fa-chevron-right"></i>
                                </button>
                            </div>
                        )}
                    </div>
                </section>
            </main>
            <Footer />
            <ScrollToTop />
            <Toast />

            {/* Fixed Cart Sidebar */}
            <div className={`side-panel cart-side-panel ${cartOpen ? 'open' : ''}`}>
                <div className="side-panel-header">
                    <h3>Your Cart ({cartItems.length})</h3>
                    <button className="close-panel" onClick={() => setCartOpen(false)}>&times;</button>
                </div>
                <div className="side-panel-content">
                    {cartItems.length === 0 ? (
                        <div className="empty-side-panel">
                            <i className="fas fa-shopping-cart"></i>
                            <p>Your cart is empty</p>
                        </div>
                    ) : (
                        <div className="side-items-list">
                            {cartItems.map((item, index) => (
                                <div key={`${item.id}-${index}`} className="side-item">
                                    <div className="side-item-image">
                                        <img src={item.image || 'https://via.placeholder.com/150'} alt={item.name} onError={handleImageError} />
                                    </div>
                                    <div className="side-item-info">
                                        <h4>{item.name}</h4>
                                        <div className="side-item-price">₹{item.price}</div>
                                        <div className="side-item-qty">
                                            <button onClick={() => updateCartQuantity(item.id, (item.quantity || 1) - 1)}>-</button>
                                            <span>{item.quantity || 1}</span>
                                            <button onClick={() => updateCartQuantity(item.id, (item.quantity || 1) + 1)}>+</button>
                                        </div>
                                    </div>
                                    <button className="side-item-remove" onClick={() => removeFromCart(item.id)}>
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
                            <span>Total:</span>
                            <span>₹{getCartTotal().toLocaleString()}</span>
                        </div>
                        <button className="side-checkout-btn" onClick={checkout}>Checkout</button>
                    </div>
                )}
            </div>

            {/* Fixed Wishlist Sidebar */}
            <div className={`side-panel wishlist-side-panel ${wishlistOpen ? 'open' : ''}`}>
                <div className="side-panel-header">
                    <h3>Wishlist ({wishlist.length})</h3>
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
                            {wishlist.map(item => (
                                <div key={item.id} className="side-item">
                                    <div className="side-item-image">
                                        <img src={item.image} alt={item.name} />
                                    </div>
                                    <div className="side-item-info">
                                        <h4>{item.name}</h4>
                                        <div className="side-item-price">₹{item.price}</div>
                                        <button className="side-add-cart-btn" onClick={() => {
                                            addToCart(item)
                                            toggleWishlist(item)
                                        }}>Add to Cart</button>
                                    </div>
                                    <button className="side-item-remove" onClick={() => toggleWishlist(item)}>
                                        <i className="fas fa-trash-alt"></i>
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Sidebar Overlay */}
            {(cartOpen || wishlistOpen) && <div className="side-panel-overlay" onClick={() => { setCartOpen(false); setWishlistOpen(false); }}></div>}
        </>
    )
}

export default Marketplace
