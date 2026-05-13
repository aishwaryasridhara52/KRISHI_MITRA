import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import './Chat.css'

const Chat = () => {
    const navigate = useNavigate()
    const [messages, setMessages] = useState([
        {
            id: 1,
            type: 'bot',
            content: 'नमस्ते! I\'m Krushi Sahayak 🇮🇳\nHow can I help you with your farming today?',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ])
    const [inputMessage, setInputMessage] = useState('')
    const [isTyping, setIsTyping] = useState(false)
    const messagesEndRef = useRef(null)

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    const quickReplies = [
        { text: '🌱 Best crops?', query: 'What are the best crops for this season?' },
        { text: '💰 PM-KISAN', query: 'Tell me about PM-KISAN scheme' },
        { text: '🧪 Soil health', query: 'How to check soil health?' },
        { text: '⛅ Weather', query: 'Weather forecast for farming' }
    ]

    const getBotResponse = (userMessage) => {
        const message = userMessage.toLowerCase()

        if (message.includes('hello') || message.includes('hi') || message.includes('namaste') || message.includes('hey')) {
            const replies = [
                "Namaste! 🙏 I'm Krushi Sahayak. How can I assist you with your farming today?",
                "Hello! Great to see you. What's happening on your farm?",
                "Namaste! I'm here to help you improve your yield. What's on your mind?"
            ]
            return replies[Math.floor(Math.random() * replies.length)]
        }
        else if (message.includes('crop') || message.includes('grow') || message.includes('plant')) {
            if (message.includes('wheat')) {
                return "Wheat is best sown between October and December. It needs a cool climate and loamy soil. Are you looking for specific variety recommendations?"
            }
            if (message.includes('rice') || message.includes('paddy')) {
                return "Rice requires standing water and temperatures between 20-35°C. For better yield, try the SRI method. Have you heard of it?"
            }
            return "Based on the current season, popular crops are: Wheat (Rabi), Rice (Kharif), and Vegetables year-round. What's your region?"
        }
        else if (message.includes('pm-kisan') || message.includes('pmkisan')) {
            return "PM-KISAN provides ₹6,000/year to small farmers in 3 installments. Check status at pmkisan.gov.in. Are you registered?"
        }
        else if (message.includes('weather') || message.includes('rain')) {
            return "Check our Weather page for 7-day forecasts. For monsoon prediction, I recommend checking IMD's official website."
        }
        else if (message.includes('fertilizer') || message.includes('soil')) {
            return "Use fertilizers based on soil test results. Generally, NPK 10:26:26 at sowing and Urea 30-45 days after sowing. Have you tested your soil?"
        }
        else if (message.includes('market') || message.includes('price')) {
            return "Check our Marketplace page for live mandi prices. Current rates: Wheat ₹2,450/q, Rice ₹3,120/q, Cotton ₹7,850/q. What are you selling?"
        }
        else if (message.includes('subsidy') || message.includes('scheme')) {
            return "We have many schemes: PM-KUSUM (solar pumps), Drip Irrigation (55% subsidy), and more. Check our Schemes page!"
        }
        else if (message.includes('thank')) {
            return "You're welcome! 😊 Jai Jawan, Jai Kisan! Any other questions?"
        }
        else {
            return "I'm Krushi Sahayak, here to help with crops, schemes, weather, and farming practices. Could you please be more specific?"
        }
    }

    const sendMessage = () => {
        if (!inputMessage.trim()) return

        const userMsg = {
            id: messages.length + 1,
            type: 'user',
            content: inputMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
        setMessages(prev => [...prev, userMsg])
        setInputMessage('')
        setIsTyping(true)

        setTimeout(() => {
            const botResponse = getBotResponse(inputMessage)
            const botMsg = {
                id: messages.length + 2,
                type: 'bot',
                content: botResponse,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
            setMessages(prev => [...prev, botMsg])
            setIsTyping(false)
        }, 1500)
    }

    const sendQuickReply = (query) => {
        const userMsg = {
            id: messages.length + 1,
            type: 'user',
            content: query,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
        setMessages(prev => [...prev, userMsg])
        setIsTyping(true)

        setTimeout(() => {
            const botResponse = getBotResponse(query)
            const botMsg = {
                id: messages.length + 2,
                type: 'bot',
                content: botResponse,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
            setMessages(prev => [...prev, botMsg])
            setIsTyping(false)
        }, 1500)
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            sendMessage()
        }
    }

    const clearChat = () => {
        setMessages([
            {
                id: 1,
                type: 'bot',
                content: 'नमस्ते! I\'m Krushi Sahayak 🇮🇳\nHow can I help you with your farming today?',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
        ])
    }

    const goBack = () => {
        navigate(-1) // Go back to previous page
    }

    return (
        <div className="chat-fullscreen">
            {/* Chat Header */}
            <div className="chat-header">
                <div className="chat-header-left">
                    <button className="back-btn" onClick={goBack}>
                        <i className="fas fa-arrow-left"></i>
                    </button>
                    <div className="chat-avatar">
                        <i className="fas fa-robot"></i>
                    </div>
                    <div className="chat-info">
                        <h2>Krushi Sahayak</h2>
                        <div className="chat-status">
                            <span className="status-dot"></span>
                            <span className="status-text">Online • AI Farming Assistant</span>
                        </div>
                    </div>
                </div>
                <div className="chat-header-right">
                    <button className="clear-btn" onClick={clearChat} title="Clear chat">
                        <i className="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>

            {/* Chat Messages Area */}
            <div className="chat-messages-area">
                <div className="messages-container">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`message-wrapper ${msg.type}`}>
                            <div className="message-avatar">
                                <i className={`fas ${msg.type === 'bot' ? 'fa-robot' : 'fa-user'}`}></i>
                            </div>
                            <div className="message-bubble">
                                <div className="message-content">
                                    <p>{msg.content}</p>
                                </div>
                                <div className="message-time">{msg.time}</div>
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="message-wrapper bot">
                            <div className="message-avatar">
                                <i className="fas fa-robot"></i>
                            </div>
                            <div className="message-bubble typing">
                                <div className="typing-indicator">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Quick Replies */}
            <div className="quick-replies-container">
                <div className="quick-replies">
                    {quickReplies.map((reply, index) => (
                        <button
                            key={index}
                            className="quick-reply-btn"
                            onClick={() => sendQuickReply(reply.query)}
                        >
                            {reply.text}
                        </button>
                    ))}
                </div>
            </div>

            {/* Input Area */}
            <div className="chat-input-area">
                <input
                    type="text"
                    className="chat-input"
                    placeholder="Type your question here..."
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                />
                <button
                    className="send-btn"
                    onClick={sendMessage}
                    disabled={!inputMessage.trim()}
                >
                    <i className="fas fa-paper-plane"></i>
                </button>
            </div>
        </div>
    )
}

export default Chat