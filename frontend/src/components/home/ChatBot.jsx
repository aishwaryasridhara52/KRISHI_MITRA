import React from 'react'
import { useNavigate } from 'react-router-dom'
import './ChatBot.css'

const ChatBot = () => {
    const navigate = useNavigate()

    const openFullChat = () => {
        navigate('/chat')
    }

    return (
        <div className="chatbot-icon" onClick={openFullChat}>
            <i className="fas fa-robot"></i>
        </div>
    )
}

export default ChatBot