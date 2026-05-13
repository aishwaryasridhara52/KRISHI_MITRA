import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PrivateHeader from '../components/common/PrivateHeader'
import BackButton from '../components/common/BackButton'
import Footer from '../components/common/PrivateFooter'
import ScrollToTop from '../components/common/ScrollToTop'
import Toast from '../components/common/Toast'
import './FarmerGames.css'
import tomato from '../assets/images/tomato.png'
import cotton from '../assets/images/cotton.png'
import wheat from '../assets/images/wheat.png'
import rice from '../assets/images/rice.png'
import sugarcane from '../assets/images/sugarcane.png'
import maize from '../assets/images/maize.png'

const FarmerGames = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [activeGame, setActiveGame] = useState('quiz')
    const [currentQuiz, setCurrentQuiz] = useState(null)
    const [selectedAnswer, setSelectedAnswer] = useState(null)
    const [showResult, setShowResult] = useState(false)
    const [score, setScore] = useState(0)
    const [quizIndex, setQuizIndex] = useState(0)
    const [userAnswers, setUserAnswers] = useState([])
    const [gameScore, setGameScore] = useState(0)
    const [highScore, setHighScore] = useState(0)
    const [flippedCard, setFlippedCard] = useState(null)
    const [matchedCards, setMatchedCards] = useState([])

    // Crop Identification State
    const [currentCrop, setCurrentCrop] = useState(null)
    const [cropOptions, setCropOptions] = useState([])
    const [cropScore, setCropScore] = useState(0)
    const [cropIndex, setCropIndex] = useState(0)
    const [cropShowResult, setCropShowResult] = useState(false)

    useEffect(() => {
        // Check if user is logged in
        const userData = JSON.parse(localStorage.getItem('user') || sessionStorage.getItem('user'))
        if (!userData) {
            navigate('/login')
            return
        }
        setUser(userData)

        // Load high score
        const savedHighScore = localStorage.getItem('farmer_quiz_highscore')
        if (savedHighScore) {
            setHighScore(parseInt(savedHighScore))
        }

        // Load first quiz
        loadQuiz(0)

        // Initialize crop game
        loadCropGame()

        // Show welcome toast
        setTimeout(() => {
            showToast('Welcome to Farmer Games! 🎮')
        }, 1000)
    }, [navigate])

    const showToast = (message) => {
        const toastEvent = new CustomEvent('showToast', {
            detail: { message }
        })
        window.dispatchEvent(toastEvent)
    }

    // Quiz Data
    const quizzes = [
        {
            id: 1,
            question: "What is the best time to sow wheat in North India?",
            options: [
                "March-April",
                "June-July",
                "October-November",
                "January-February"
            ],
            correct: 2,
            explanation: "Wheat is a Rabi crop sown in October-November and harvested in March-April.",
            difficulty: "Easy"
        },
        {
            id: 2,
            question: "Which crop is known as the 'King of Pulses' in India?",
            options: [
                "Moong Dal",
                "Masoor Dal",
                "Chana (Chickpea)",
                "Urad Dal"
            ],
            correct: 2,
            explanation: "Chana (Chickpea) is called the King of Pulses as India is the largest producer.",
            difficulty: "Easy"
        },
        {
            id: 3,
            question: "What is the ideal pH range for most crops?",
            options: [
                "3.5-5.5",
                "6.0-7.5",
                "8.0-9.0",
                "4.0-5.0"
            ],
            correct: 1,
            explanation: "Most crops grow best in slightly acidic to neutral soil with pH 6.0-7.5.",
            difficulty: "Medium"
        },
        {
            id: 4,
            question: "Which fertilizer is richest in Nitrogen?",
            options: [
                "DAP",
                "Urea",
                "MOP",
                "SSP"
            ],
            correct: 1,
            explanation: "Urea contains 46% Nitrogen, the highest among common fertilizers.",
            difficulty: "Medium"
        },
        {
            id: 5,
            question: "PM-KISAN provides how much financial benefit per year?",
            options: [
                "₹2,000",
                "₹4,000",
                "₹6,000",
                "₹8,000"
            ],
            correct: 2,
            explanation: "PM-KISAN provides ₹6,000 per year in 3 equal installments of ₹2,000 each.",
            difficulty: "Easy"
        },
        {
            id: 6,
            question: "Which state is the largest producer of sugarcane in India?",
            options: [
                "Punjab",
                "Maharashtra",
                "Uttar Pradesh",
                "Karnataka"
            ],
            correct: 2,
            explanation: "Uttar Pradesh is the largest producer of sugarcane in India.",
            difficulty: "Medium"
        },
        {
            id: 7,
            question: "What is the scientific name of rice?",
            options: [
                "Triticum aestivum",
                "Zea mays",
                "Oryza sativa",
                "Solanum tuberosum"
            ],
            correct: 2,
            explanation: "Oryza sativa is the scientific name of rice.",
            difficulty: "Hard"
        },
        {
            id: 8,
            question: "Which of these is a Kharif crop?",
            options: [
                "Wheat",
                "Gram",
                "Mustard",
                "Cotton"
            ],
            correct: 3,
            explanation: "Cotton is a Kharif crop grown during monsoon season (June-October).",
            difficulty: "Easy"
        },
        {
            id: 9,
            question: "What is the recommended NPK ratio for wheat?",
            options: [
                "4:2:1",
                "6:2:1",
                "3:1:2",
                "2:1:1"
            ],
            correct: 0,
            explanation: "The recommended NPK ratio for wheat is 4:2:1 (120:60:30 kg/ha).",
            difficulty: "Hard"
        },
        {
            id: 10,
            question: "Which insect causes 'Bacterial Wilt' in tomatoes?",
            options: [
                "Aphids",
                "Whitefly",
                "Thrips",
                "None of these"
            ],
            correct: 3,
            explanation: "Bacterial Wilt is caused by bacteria (Ralstonia solanacearum), not insects.",
            difficulty: "Medium"
        }
    ]

    // Memory Match Cards Data
    const memoryCards = [
        { id: 1, name: 'Wheat', icon: 'fa-wheat-alt' },
        { id: 2, name: 'Wheat', icon: 'fa-wheat-alt' },
        { id: 3, name: 'Rice', icon: 'fa-utensils' },
        { id: 4, name: 'Rice', icon: 'fa-utensils' },
        { id: 5, name: 'Cotton', icon: 'fa-tshirt' },
        { id: 6, name: 'Cotton', icon: 'fa-tshirt' },
        { id: 7, name: 'Sugarcane', icon: 'fa-cane-candy' },
        { id: 8, name: 'Sugarcane', icon: 'fa-cane-candy' },
        { id: 9, name: 'Maize', icon: 'fa-seedling' },
        { id: 10, name: 'Maize', icon: 'fa-seedling' },
        { id: 11, name: 'Potato', icon: 'fa-apple-alt' },
        { id: 12, name: 'Potato', icon: 'fa-apple-alt' }
    ]

    // Crop Identification Data
    const cropImages = [
        { id: 1, name: 'Wheat', image: wheat },
        { id: 2, name: 'Rice', image: rice },
        { id: 3, name: 'Cotton', image: cotton },
        { id: 4, name: 'Maize', image: maize },
        { id: 5, name: 'Sugarcane', image: sugarcane },
        { id: 6, name: 'Tomato', image: tomato }
    ]

    // Load Quiz
    const loadQuiz = (index) => {
        if (index < quizzes.length) {
            setCurrentQuiz(quizzes[index])
            setSelectedAnswer(null)
            setShowResult(false)
            setQuizIndex(index)
        }
    }

    const handleAnswerSelect = (answerIndex) => {
        if (showResult) return
        setSelectedAnswer(answerIndex)
    }

    const checkAnswer = () => {
        if (selectedAnswer === null) {
            showToast('Please select an answer first!')
            return
        }

        const isCorrect = selectedAnswer === currentQuiz.correct
        const newScore = isCorrect ? score + 10 : score

        setScore(newScore)
        setShowResult(true)
        setUserAnswers([...userAnswers, {
            question: currentQuiz.question,
            selected: selectedAnswer,
            correct: currentQuiz.correct,
            isCorrect: isCorrect
        }])

        if (isCorrect) {
            showToast('✅ Correct! +10 points')
        } else {
            showToast(`❌ Wrong! Correct answer: ${currentQuiz.options[currentQuiz.correct]}`)
        }
    }

    const nextQuestion = () => {
        if (quizIndex + 1 < quizzes.length) {
            loadQuiz(quizIndex + 1)
        } else {
            // Quiz completed
            const finalScore = score
            if (finalScore > highScore) {
                setHighScore(finalScore)
                localStorage.setItem('farmer_quiz_highscore', finalScore)
                showToast(`🎉 New High Score: ${finalScore}! 🎉`)
            }
            showToast(`Quiz completed! Your score: ${finalScore}/${quizzes.length * 10}`)
            setActiveGame('quiz-complete')
        }
    }

    const resetQuiz = () => {
        setScore(0)
        setQuizIndex(0)
        setUserAnswers([])
        loadQuiz(0)
        setActiveGame('quiz')
    }

    // Memory Match Game Functions
    const handleCardClick = (index) => {
        if (matchedCards.includes(index)) return
        if (flippedCard === index) return

        if (flippedCard !== null) {
            // Check for match
            if (memoryCards[flippedCard].name === memoryCards[index].name) {
                setMatchedCards([...matchedCards, flippedCard, index])
                setGameScore(gameScore + 10)
                showToast('🎉 Match found! +10 points')
            } else {
                showToast('❌ No match! Try again')
            }
            setFlippedCard(null)
        } else {
            setFlippedCard(index)
        }
    }

    const resetMemoryGame = () => {
        setFlippedCard(null)
        setMatchedCards([])
        setGameScore(0)
        showToast('Game reset! Try to match all pairs')
    }

    // Crop Identification Game Functions
    const loadCropGame = () => {
        if (cropImages.length > 0) {
            const randomIndex = Math.floor(Math.random() * cropImages.length)
            const crop = cropImages[randomIndex]
            setCurrentCrop(crop)

            // Generate random options including the correct one
            const otherCrops = cropImages.filter(c => c.id !== crop.id)
            const randomOptions = [...otherCrops]
                .sort(() => 0.5 - Math.random())
                .slice(0, 3)

            const options = [...randomOptions, crop]
                .sort(() => 0.5 - Math.random())

            setCropOptions(options)
            setSelectedAnswer(null)
            setCropShowResult(false)
        }
    }

    const checkCropAnswer = (selectedCrop) => {
        if (cropShowResult) return

        const isCorrect = selectedCrop.id === currentCrop.id

        if (isCorrect) {
            const newScore = cropScore + 10
            setCropScore(newScore)
            showToast('✅ Correct! +10 points')

            if (newScore > highScore) {
                setHighScore(newScore)
                localStorage.setItem('farmer_quiz_highscore', newScore)
            }
        } else {
            showToast(`❌ Wrong! The correct answer is ${currentCrop.name}`)
        }

        setSelectedAnswer(selectedCrop.id)
        setCropShowResult(true)
    }

    const nextCrop = () => {
        loadCropGame()
    }

    const resetCropGame = () => {
        setCropScore(0)
        loadCropGame()
    }

    const userName = user?.name || 'Guest'

    return (
        <>
            <PrivateHeader />
            <BackButton />
            <main className="games-page">
                <div className="container">

                    {/* HEADER */}
                    <section className="games-header">
                        <h1><i className="fas fa-gamepad"></i> Farmer Games & Quizzes</h1>
                        <p>Learn while playing! Test your farming knowledge and have fun</p>

                        <div className="games-stats">
                            <div className="stat-card">
                                <i className="fas fa-trophy"></i>
                                <span className="stat-value">{highScore}</span>
                                <span className="stat-label">Highest Score</span>
                            </div>

                            <div className="stat-card">
                                <i className="fas fa-star"></i>
                                <span className="stat-value">
                                    {activeGame === 'quiz' || activeGame === 'quiz-complete' ? score : 
                                     activeGame === 'memory' ? gameScore : cropScore}
                                </span>
                                <span className="stat-label">Current Score</span>
                            </div>
                        </div>
                    </section>

                    {/* GAME TABS */}
                    <div className="game-tabs">
                        <button className={`tab-btn ${activeGame === 'quiz' ? 'active' : ''}`}
                            onClick={() => {
                                setActiveGame('quiz')
                                if (!currentQuiz) loadQuiz(0)
                            }}>
                            <i className="fas fa-question-circle"></i> Quiz
                        </button>

                        <button className={`tab-btn ${activeGame === 'memory' ? 'active' : ''}`}
                            onClick={() => setActiveGame('memory')}>
                            <i className="fas fa-brain"></i> Memory Match
                        </button>

                        <button className={`tab-btn ${activeGame === 'identify' ? 'active' : ''}`}
                            onClick={() => {
                                setActiveGame('identify')
                                loadCropGame()
                            }}>
                            <i className="fas fa-leaf"></i> Identify Crop
                        </button>
                    </div>

                    {/* ================= QUIZ GAME ================= */}
                    {activeGame === 'quiz' && currentQuiz && (
                        <div className="game-container quiz-game">
                            <div className="game-header">
                                <div className="score-display">
                                    <i className="fas fa-trophy"></i>
                                    <span>Score: {score}</span>
                                </div>
                                <div className="progress-display">
                                    Question {quizIndex + 1} of {quizzes.length}
                                </div>
                                <div className="difficulty-badge">
                                    {currentQuiz.difficulty}
                                </div>
                            </div>

                            <div className="question-card">
                                <h2>{currentQuiz.question}</h2>
                                <div className="options-grid">
                                    {currentQuiz.options.map((option, idx) => (
                                        <button
                                            key={idx}
                                            className={`option-btn ${selectedAnswer === idx ? 'selected' : ''} ${showResult && idx === currentQuiz.correct ? 'correct' : ''} ${showResult && selectedAnswer === idx && idx !== currentQuiz.correct ? 'wrong' : ''}`}
                                            onClick={() => handleAnswerSelect(idx)}
                                            disabled={showResult}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>

                                {showResult && (
                                    <div className="explanation-box">
                                        <i className="fas fa-lightbulb"></i>
                                        <p>{currentQuiz.explanation}</p>
                                    </div>
                                )}

                                <div className="quiz-actions">
                                    {!showResult ? (
                                        <button className="check-btn" onClick={checkAnswer}>
                                            <i className="fas fa-check"></i> Check Answer
                                        </button>
                                    ) : (
                                        <button className="next-btn" onClick={nextQuestion}>
                                            {quizIndex + 1 < quizzes.length ? 'Next Question →' : 'See Results'}
                                        </button>
                                    )}
                                </div>
                            </div>

                            {quizIndex + 1 === quizzes.length && showResult && (
                                <div className="quiz-complete-modal">
                                    <div className="modal-content">
                                        <i className="fas fa-trophy"></i>
                                        <h3>Quiz Complete!</h3>
                                        <p>Your Score: {score}/{quizzes.length * 10}</p>
                                        {score === quizzes.length * 10 && <p>🎉 Perfect Score! You're a farming expert! 🎉</p>}
                                        <button className="play-again-btn" onClick={resetQuiz}>
                                            <i className="fas fa-redo-alt"></i> Play Again
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* ================= MEMORY MATCH GAME ================= */}
                    {activeGame === 'memory' && (
                        <div className="game-container memory-game">
                            <div className="game-header">
                                <div className="score-display">
                                    <i className="fas fa-trophy"></i>
                                    <span>Score: {gameScore}</span>
                                </div>
                                <div className="progress-display">
                                    Pairs Found: {matchedCards.length / 2} / 6
                                </div>
                                <button className="reset-game-btn" onClick={resetMemoryGame}>
                                    <i className="fas fa-redo-alt"></i> Reset
                                </button>
                            </div>

                            <div className="memory-grid">
                                {memoryCards.map((card, idx) => (
                                    <div
                                        key={idx}
                                        className={`memory-card ${flippedCard === idx ? 'flipped' : ''} ${matchedCards.includes(idx) ? 'matched' : ''}`}
                                        onClick={() => !matchedCards.includes(idx) && handleCardClick(idx)}
                                    >
                                        <div className="card-front">
                                            <i className={`fas ${card.icon}`}></i>
                                            <span>{card.name}</span>
                                        </div>
                                        <div className="card-back">
                                            <i className="fas fa-seedling"></i>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {matchedCards.length === memoryCards.length && (
                                <div className="game-complete">
                                    <i className="fas fa-trophy"></i>
                                    <h3>Congratulations!</h3>
                                    <p>You matched all pairs! Score: {gameScore} points</p>
                                    <button className="play-again-btn" onClick={resetMemoryGame}>
                                        <i className="fas fa-redo-alt"></i> Play Again
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    {/* ================= CROP IDENTIFICATION GAME ================= */}
                    {activeGame === 'identify' && currentCrop && (
                        <div className="game-container identify-game">
                            <div className="game-header">
                                <div className="score-display">
                                    <i className="fas fa-trophy"></i>
                                    <span>Score: {cropScore}</span>
                                </div>
                                <div className="progress-display">
                                    Identify the crop
                                </div>
                                {cropShowResult && (
                                    <button className="next-crop-btn" onClick={nextCrop}>
                                        Next Crop <i className="fas fa-arrow-right"></i>
                                    </button>
                                )}
                                <button className="reset-game-btn" onClick={resetCropGame}>
                                    <i className="fas fa-redo-alt"></i> Reset
                                </button>
                            </div>

                            <div className="crop-image-container">
                                <img src={currentCrop.image} alt={currentCrop.name} />
                            </div>

                            <div className="crop-options-grid">
                                {cropOptions.map((crop, idx) => (
                                    <button
                                        key={idx}
                                        className={`crop-option-btn ${cropShowResult && crop.id === currentCrop.id ? 'correct' : ''} ${cropShowResult && selectedAnswer === crop.id && crop.id !== currentCrop.id ? 'wrong' : ''}`}
                                        onClick={() => checkCropAnswer(crop)}
                                        disabled={cropShowResult}
                                    >
                                        {crop.name}
                                    </button>
                                ))}
                            </div>

                            {cropShowResult && (
                                <div className="crop-fact">
                                    <i className="fas fa-info-circle"></i>
                                    <p><strong>Did you know?</strong> {currentCrop.name} is one of India's major crops! {currentCrop.name === 'Tomato' ? 'India is the second-largest producer of tomatoes in the world.' :
                                        currentCrop.name === 'Wheat' ? 'India is the second-largest producer of wheat globally.' :
                                            currentCrop.name === 'Rice' ? 'India is the second-largest producer of rice in the world.' :
                                                currentCrop.name === 'Cotton' ? 'India is the largest producer of cotton in the world.' :
                                                    currentCrop.name === 'Sugarcane' ? 'India is the second-largest producer of sugarcane.' :
                                                        'India is one of the largest producers of maize in Asia.'}</p>
                                </div>
                            )}

                            {!cropShowResult && (
                                <p className="game-hint">Click on the correct crop name</p>
                            )}
                        </div>
                    )}

                    {/* Quiz Complete State */}
                    {activeGame === 'quiz-complete' && (
                        <div className="game-container quiz-complete-container">
                            <div className="quiz-complete-modal show">
                                <div className="modal-content">
                                    <i className="fas fa-trophy"></i>
                                    <h3>Quiz Complete!</h3>
                                    <p>Your Score: {score}/{quizzes.length * 10}</p>
                                    {score === quizzes.length * 10 && <p>🎉 Perfect Score! You're a farming expert! 🎉</p>}
                                    <div className="quiz-actions">
                                        <button className="play-again-btn" onClick={resetQuiz}>
                                            <i className="fas fa-redo-alt"></i> Play Again
                                        </button>
                                        <button className="other-games-btn" onClick={() => setActiveGame('memory')}>
                                            <i className="fas fa-gamepad"></i> Try Other Games
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Leaderboard Section */}
                    <section className="leaderboard-section">
                        <h2><i className="fas fa-chart-line"></i> Weekly Leaderboard</h2>
                        <div className="leaderboard">
                            <div className="leaderboard-item gold">
                                <span className="rank">1</span>
                                <span className="player">{userName}</span>
                                <span className="score">{Math.max(score, cropScore, gameScore)} pts</span>
                            </div>
                            <div className="leaderboard-item silver">
                                <span className="rank">2</span>
                                <span className="player">Raj Singh</span>
                                <span className="score">450 pts</span>
                            </div>
                            <div className="leaderboard-item bronze">
                                <span className="rank">3</span>
                                <span className="player">Meena Devi</span>
                                <span className="score">380 pts</span>
                            </div>
                            <div className="leaderboard-item">
                                <span className="rank">4</span>
                                <span className="player">Amit Patel</span>
                                <span className="score">320 pts</span>
                            </div>
                            <div className="leaderboard-item">
                                <span className="rank">5</span>
                                <span className="player">Sita Kumari</span>
                                <span className="score">290 pts</span>
                            </div>
                        </div>
                    </section>

                </div>
            </main>

            <Footer />
            <ScrollToTop />
            <Toast />
        </>
    )
}
export default FarmerGames