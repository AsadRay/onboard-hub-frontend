import React, { useState, useEffect, useRef } from "react";
import { createAgent } from "../api";
import "../frontend/CreateAgent.css";

export default function CreateAgent({ onAgentCreated }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const formRef = useRef(null);

  // Create animated background elements
  useEffect(() => {
    const createRandomParticle = () => {
      const animatedBg = document.querySelector('.create-agent-animated-bg')
      if (!animatedBg) return

      const particle = document.createElement('div')
      particle.classList.add('create-particle')
      particle.style.left = Math.random() * 100 + '%'
      particle.style.top = Math.random() * 100 + '%'
      particle.style.animationDelay = Math.random() * 8 + 's'
      particle.style.animationDuration = (6 + Math.random() * 6) + 's'
      
      animatedBg.appendChild(particle)
      
      // Remove particle after animation cycle
      setTimeout(() => {
        if (particle.parentNode) {
          particle.remove()
        }
      }, 15000)
    }

    // Create new particles periodically
    const particleInterval = setInterval(createRandomParticle, 2000)

    return () => {
      clearInterval(particleInterval)
    }
  }, [])

  // Handle form click effect
  const handleFormClick = (e) => {
    const form = formRef.current
    if (!form) return

    // Add clicked class for golden effect
    form.classList.add('form-clicked')
    
    // Create ripple effect
    const ripple = document.createElement('div')
    ripple.classList.add('form-ripple')
    
    const rect = form.getBoundingClientRect()
    const size = 30
    const x = e.clientX - rect.left - size / 2
    const y = e.clientY - rect.top - size / 2
    
    ripple.style.width = ripple.style.height = size + 'px'
    ripple.style.left = x + 'px'
    ripple.style.top = y + 'px'
    
    form.appendChild(ripple)
    
    // Remove ripple after animation
    setTimeout(() => {
      if (ripple.parentNode) {
        ripple.remove()
      }
    }, 500)
    
    // Remove clicked class after a delay
    setTimeout(() => {
      form.classList.remove('form-clicked')
    }, 1500)
  }

  async function handleCreate(e) {
    e.preventDefault();
    setError(""); 
    setMsg("");
    setIsLoading(true);

    // Add success animation to form
    const form = formRef.current
    if (form) {
      form.classList.add('form-processing')
    }

    try {
      const res = await createAgent(email, password);
      if (res.msg === "Agent created successfully") {
        setMsg("Agent created!");
        setEmail(""); 
        setPassword("");
        
        // Success animation
        if (form) {
          form.classList.remove('form-processing')
          form.classList.add('form-success')
          setTimeout(() => {
            form.classList.remove('form-success')
          }, 2000)
        }

        onAgentCreated && onAgentCreated();
      } else {
        setError(res.msg || "Error");
        if (form) {
          form.classList.remove('form-processing')
          form.classList.add('form-error')
          setTimeout(() => {
            form.classList.remove('form-error')
          }, 2000)
        }
      }
    } catch (err) {
      setError("An error occurred");
      if (form) {
        form.classList.remove('form-processing')
        form.classList.add('form-error')
        setTimeout(() => {
          form.classList.remove('form-error')
        }, 2000)
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="create-agent-container">
      {/* Animated Background */}
      <div className="create-agent-animated-bg">
        <div className="create-floating-orb"></div>
        <div className="create-floating-orb"></div>
        <div className="create-floating-orb"></div>
        <div className="create-geometric-shape"></div>
        <div className="create-geometric-shape"></div>
      </div>

      <div className="create-agent-content">
        <div className="create-agent-header">
          <div className="create-agent-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="8.5" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="20" y1="8" x2="20" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="23" y1="11" x2="17" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h5 className="create-agent-title">Create New Agent</h5>
        </div>

        <form 
          onSubmit={handleCreate} 
          className="inline-form" 
          ref={formRef}
          onClick={handleFormClick}
        >
          <div className="input-group">
            <div className="input-wrapper">
              <input 
                value={email} 
                placeholder="Agent Email" 
                onChange={e => setEmail(e.target.value)} 
                required 
                disabled={isLoading}
              />
              <div className="input-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          <div className="input-group">
            <div className="input-wrapper">
              <input 
                value={password} 
                type="password" 
                placeholder="Password" 
                onChange={e => setPassword(e.target.value)} 
                required 
                disabled={isLoading}
              />
              <div className="input-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="16" r="1" fill="currentColor"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            className={`create-button ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <svg className="loading-spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 12A9 9 0 1 1 12 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Creating...
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <line x1="12" y1="5" x2="12" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="5" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Create Agent
              </>
            )}
          </button>
        </form>

        {msg && (
          <div className="success-message">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.7088 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.76488 14.1003 1.98234 16.07 2.86" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <polyline points="22,4 12,14.01 9,11.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {msg}
          </div>
        )}

        {error && (
          <div className="error-message">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" strokeWidth="2"/>
              <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" strokeWidth="2"/>
            </svg>
            {error}
          </div>
        )}
      </div>
    </div>
  );
}