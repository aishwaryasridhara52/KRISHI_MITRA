import React from 'react'
import { useNavigate } from 'react-router-dom'

const BackButton = () => {
    const navigate = useNavigate()
    
    return (
        <button 
            onClick={() => navigate(-1)} 
            className="back-btn-global"
            title="Go Back"
        >
            <i className="fas fa-arrow-left"></i> <span>Back</span>
        </button>
    )
}

export default BackButton
