// "use client"

import { useState, useEffect, useRef } from "react"
import { login } from "../api"
import "../frontend/Login.css"

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isAdmin, setIsAdmin] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const loginCardRef = useRef(null)

  // Create animated background elements
  useEffect(() => {
    const createRandomParticle = () => {
      const animatedBg = document.querySelector('.animated-bg')
      if (!animatedBg) return

      const particle = document.createElement('div')
      particle.classList.add('particle')
      particle.style.left = Math.random() * 100 + '%'
      particle.style.top = Math.random() * 100 + '%'
      particle.style.animationDelay = Math.random() * 12 + 's'
      particle.style.animationDuration = (8 + Math.random() * 8) + 's'
      
      animatedBg.appendChild(particle)
      
      // Remove particle after animation cycle
      setTimeout(() => {
        if (particle.parentNode) {
          particle.remove()
        }
      }, 20000)
    }

    // Create new particles periodically
    const particleInterval = setInterval(createRandomParticle, 3000)

    return () => {
      clearInterval(particleInterval)
    }
  }, [])

  // Handle click effect on login card
  const handleCardClick = (e) => {
    const loginCard = loginCardRef.current
    if (!loginCard) return

    // Add clicked class for golden effect
    loginCard.classList.add('clicked')
    
    // Create ripple effect
    const ripple = document.createElement('div')
    ripple.classList.add('click-ripple')
    
    const rect = loginCard.getBoundingClientRect()
    const size = 50
    const x = e.clientX - rect.left - size / 2
    const y = e.clientY - rect.top - size / 2
    
    ripple.style.width = ripple.style.height = size + 'px'
    ripple.style.left = x + 'px'
    ripple.style.top = y + 'px'
    
    loginCard.appendChild(ripple)
    
    // Remove ripple after animation
    setTimeout(() => {
      if (ripple.parentNode) {
        ripple.remove()
      }
    }, 600)
    
    // Remove clicked class after a delay
    setTimeout(() => {
      loginCard.classList.remove('clicked')
    }, 2000)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const data = await login(email, password, isAdmin)
      if (data.user_id) {
      
       
        // Success - trigger golden effect
        const loginCard = loginCardRef.current
        if (loginCard) {
          loginCard.classList.add('clicked')
        }
        
        // Call the onLogin callback
        onLogin({ user_id: data.user_id, role: data.role, email })
        
        // Remove clicked class after success animation
        setTimeout(() => {
          if (loginCard) {
            loginCard.classList.remove('clicked')
            window.location.reload();
          }
        }, 500)
      } else {
        setError(data.msg || "Login failed")
      }
    } catch (err) {
      setError("An error occurred during login")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="login-container">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="floating-orb"></div>
        <div className="floating-orb"></div>
        <div className="floating-orb"></div>
        <div className="floating-orb"></div>
        <div className="geometric-shape"></div>
        <div className="geometric-shape"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

      <div 
        className="login-card" 
        ref={loginCardRef}
        onClick={handleCardClick}
      >
        <div className="login-header">
          <div className="login-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V21C3 22.11 3.89 23 5 23H11V21H5V3H13V9H21Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <h2 className="login-title">Welcome Back</h2>
          <p className="login-subtitle">{isAdmin ? "Admin Portal Access" : "Agent Dashboard"}</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <div className="input-wrapper">
              <input
                className="login-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
              <div className="input-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points="22,6 12,13 2,6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="input-group">
            <div className="input-wrapper">
              <input
                className="login-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
              <div className="input-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="16" r="1" fill="currentColor" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>

          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                className="checkbox-input"
                type="checkbox"
                checked={isAdmin}
                onChange={(e) => setIsAdmin(e.target.checked)}
              />
              <span className="checkbox-custom"></span>
              <span className="checkbox-text">Login as Administrator</span>
            </label>
          </div>

          <button type="submit" className={`login-button ${isLoading ? "loading" : ""}`} disabled={isLoading}>
            {isLoading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {error && <div className="error-message">{error}</div>}

        <div className="login-footer">
          <p>Secure access to your dashboard</p>
        </div>
      </div>
    </div>
  )
}