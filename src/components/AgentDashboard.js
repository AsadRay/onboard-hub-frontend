import React, { useEffect, useState, useRef } from "react";
import { getAgentDashboard } from "../api";
import OnboardPerson from "./OnboardPerson";
import PersonDetails from "./PersonDetails";
import "../frontend/AgentDashboard.css";
import Logout from "./logout";

export default function AgentDashboard({ agent }) {
  const [people, setPeople] = useState([]);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(false);
  const dashboardRef = useRef(null);
  const userEmail = localStorage.getItem("email");

  // Fetch people with pagination
  const fetchPeople = async (page = 1) => {
    setLoading(true);
    try {
      const response = await getAgentDashboard(page, 4);
      if (response.people) {
        setPeople(response.people);
        setPagination(response.pagination);
        setCurrentPage(page);
      }
    } catch (error) {
      console.error("Failed to fetch people:", error);
    } finally {
      setLoading(false);
    }
  };

  function refresh() {
    fetchPeople(currentPage);
  }

  useEffect(() => {
    fetchPeople(1);
  }, []);

  // Handle pagination
  const handlePreviousPage = () => {
    if (pagination?.has_prev) {
      fetchPeople(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (pagination?.has_next) {
      fetchPeople(currentPage + 1);
    }
  };

  // Animated background particles
  useEffect(() => {
    const createRandomParticle = () => {
      const animatedBg = document.querySelector('.animated-bg');
      if (!animatedBg) return;

      const particle = document.createElement('div');
      particle.classList.add('particle');
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 12 + 's';
      particle.style.animationDuration = (8 + Math.random() * 8) + 's';
      
      animatedBg.appendChild(particle);
      
      // Remove particle after animation cycle
      setTimeout(() => {
        if (particle.parentNode) {
          particle.remove();
        }
      }, 20000);
    };

    const particleInterval = setInterval(createRandomParticle, 3000);

    return () => {
      clearInterval(particleInterval);
    };
  }, []);

  // Handle click effect on person cards
  const handleCardClick = (e) => {
    const card = e.currentTarget;
    
    // Add clicked class for effect
    card.classList.add('clicked');
    
    // Create ripple effect
    const ripple = document.createElement('div');
    ripple.classList.add('click-ripple');
    
    const rect = card.getBoundingClientRect();
    const size = 40;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    card.appendChild(ripple);
    
    // Remove ripple after animation
    setTimeout(() => {
      if (ripple.parentNode) {
        ripple.remove();
      }
    }, 600);
    
    // Remove clicked class after a delay
    setTimeout(() => {
      card.classList.remove('clicked');
    }, 2000);
  };

  return (
    <div className="agent-dashboard">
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

      <div className="dashboard-container" ref={dashboardRef}>
        {/* Header */}
             <header className="dashboard-header">
  <div className="header-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <div className="header-left">
      <div className="admin-icon">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM12 7C13.1 7 14 7.9 14 9C14 10.1 13.1 11 12 11C10.9 11 10 10.1 10 9C10 7.9 10.9 7 12 7ZM12 12C15.31 12 18 14.69 18 18V20H6V18C6 14.69 8.69 12 12 12Z" fill="currentColor"/>
        </svg>
      </div>
      <div>
        <h1 className="dashboard-title">Agent Dashboard</h1>
        <p className="dashboard-subtitle">Welcome, {userEmail}</p>
      </div>
    </div>
    <div className="header-right">
      <Logout />
    </div>
  </div>
</header>

        {/* Stats Card */}
        {pagination && (
          <div className="stats-container">
            <div className="stat-card">
              <div className="stat-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="stat-content">
                <h3 className="stat-number">{pagination.total_items}</h3>
                <p className="stat-label">Total People Onboarded</p>
              </div>
            </div>
          </div>
        )}

        {/* Onboard Person Section */}
        <div className="onboard-section">
          <div className="section-card">
            <h2 className="section-title">Onboard New Person</h2>
            <OnboardPerson onOnboard={refresh} />
          </div>
        </div>

        {/* People List */}
        <div className="people-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 className="section-title">Your Onboarded People</h2>
            
            {/* Pagination Info */}
            {pagination && pagination.total_items > 0 && (
              <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>
                Showing {people.length} of {pagination.total_items} people
                {pagination.total_pages > 1 && ` (Page ${currentPage} of ${pagination.total_pages})`}
              </div>
            )}
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'rgba(255,255,255,0.7)' }}>
              Loading people...
            </div>
          ) : people.length === 0 ? (
            <div className="empty-state">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM12 7C13.1 7 14 7.9 14 9C14 10.1 13.1 11 12 11C10.9 11 10 10.1 10 9C10 7.9 10.9 7 12 7ZM12 12C15.31 12 18 14.69 18 18V20H6V18C6 14.69 8.69 12 12 12Z" fill="currentColor"/>
              </svg>
              <h3>No People Onboarded</h3>
              <p>Use the form above to onboard your first person.</p>
            </div>
          ) : (
            <>
              <div className="people-grid">
                {people.map(p => (
                  <div 
                    key={p.id} 
                    className="person-card"
                    onClick={handleCardClick}
                  >
                    <div className="person-card-header">
                      <div className="person-avatar">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </div>
                    <div className="person-info">
                      <h3 className="person-name">{p.name}</h3>
                      <p className="person-details">Age: {p.age}</p>
                      <p className="person-details">Height: {p.height}</p>
                      <p className="person-details">Weight: {p.weight}</p>
                      
                      {/* Stats */}
                      <div style={{ 
                        display: 'flex', 
                        gap: '1rem', 
                        marginTop: '0.5rem',
                        fontSize: '0.85rem',
                        color: 'rgba(255,255,255,0.6)'
                      }}>
                        <span>📝 {p.total_reviews || 0} reviews</span>
                        <span>📷 {p.total_photos || 0} photos</span>
                      </div>
                      
                      {p.latest_review && (
                        <p className="person-review">
                          Latest: <i>{p.latest_review}</i>
                        </p>
                      )}
                    </div>
                    <button 
                      className="details-button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPerson(p.id);
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 12S5 4 12 4S23 12 23 12S19 20 12 20S1 12 1 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Details
                    </button>
                  </div>
                ))}
              </div>

              {/* Pagination Controls */}
              {pagination && pagination.total_pages > 1 && (
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  gap: '1rem', 
                  marginTop: '2rem',
                  alignItems: 'center'
                }}>
                  <button 
                    onClick={handlePreviousPage}
                    disabled={!pagination.has_prev || loading}
                    style={{
                      padding: '0.5rem 1rem',
                      background: pagination.has_prev ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '0.5rem',
                      color: 'white',
                      cursor: pagination.has_prev ? 'pointer' : 'not-allowed',
                      opacity: pagination.has_prev ? 1 : 0.5,
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Previous
                  </button>
                  
                  <span style={{ color: 'rgba(255,255,255,0.8)' }}>
                    Page {currentPage} of {pagination.total_pages}
                  </span>
                  
                  <button 
                    onClick={handleNextPage}
                    disabled={!pagination.has_next || loading}
                    style={{
                      padding: '0.5rem 1rem',
                      background: pagination.has_next ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '0.5rem',
                      color: 'white',
                      cursor: pagination.has_next ? 'pointer' : 'not-allowed',
                      opacity: pagination.has_next ? 1 : 0.5,
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal */}
        {selectedPerson && (
          <div className="modal">
            <div className="modal-content">
              <PersonDetails 
                person_id={selectedPerson} 
                onClose={() => setSelectedPerson(null)} 
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}