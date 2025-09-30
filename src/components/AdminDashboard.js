import React, { useEffect, useState, useRef } from "react";
import { getAdminAgents } from "../api";
import CreateAgent from "./CreateAgent";
import PersonDetails from "./PersonDetails";
import "../frontend/AdminDashboard.css"
import Logout from "./logout";

export default function AdminDashboard({ admin }) {
  const [agents, setAgents] = useState([]);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(false);
  const dashboardRef = useRef(null);
  const userEmail = localStorage.getItem("email");

  const fetchAgents = async (page = 1) => {
    setLoading(true);
    try {
      const response = await getAdminAgents(page, 6);
      if (response.agents) {
        setAgents(response.agents);
        setPagination(response.pagination);
        setCurrentPage(page);
      }
    } catch (error) {
      console.error("Failed to fetch agents:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAgents(1);
  }, []);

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
      
      setTimeout(() => {
        if (particle.parentNode) {
          particle.remove()
        }
      }, 20000)
    }

    const particleInterval = setInterval(createRandomParticle, 3000)

    return () => {
      clearInterval(particleInterval)
    }
  }, [])

  function refreshAgents() {
    fetchAgents(currentPage);
  }

  const handlePreviousPage = () => {
    if (pagination?.has_prev) {
      fetchAgents(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (pagination?.has_next) {
      fetchAgents(currentPage + 1);
    }
  };

  const handleCardClick = (e) => {
    const card = e.currentTarget
    
    card.classList.add('clicked')
    
    const ripple = document.createElement('div')
    ripple.classList.add('click-ripple')
    
    const rect = card.getBoundingClientRect()
    const size = 40
    const x = e.clientX - rect.left - size / 2
    const y = e.clientY - rect.top - size / 2
    
    ripple.style.width = ripple.style.height = size + 'px'
    ripple.style.left = x + 'px'
    ripple.style.top = y + 'px'
    
    card.appendChild(ripple)
    
    setTimeout(() => {
      if (ripple.parentNode) {
        ripple.remove()
      }
    }, 600)
    
    setTimeout(() => {
      card.classList.remove('clicked')
    }, 2000)
  }

  return (
    <div className="admin-dashboard">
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
        <header className="dashboard-header">
  <div className="header-content" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <div className="header-left">
      <div className="admin-icon">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM12 7C13.1 7 14 7.9 14 9C14 10.1 13.1 11 12 11C10.9 11 10 10.1 10 9C10 7.9 10.9 7 12 7ZM12 12C15.31 12 18 14.69 18 18V20H6V18C6 14.69 8.69 12 12 12Z" fill="currentColor"/>
        </svg>
      </div>
      <div>
        <h1 className="dashboard-title">Admin Dashboard</h1>
        <p className="dashboard-subtitle">Welcome back, {userEmail}</p>
      </div>
    </div>
    <div className="header-right">
      <Logout />
    </div>
  </div>
</header>

        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="8.5" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="17,11 19,13 23,9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="stat-content">
              <h3 className="stat-number">{pagination?.total_items || agents.length}</h3>
              <p className="stat-label">Total Agents</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M23 21V19C23 18.1332 22.6629 17.2992 22.0503 16.6758C21.4377 16.0524 20.5986 15.6831 19.7319 15.6383" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 3.13C16.8604 3.17552 17.6797 3.52128 18.3049 4.1141C18.9301 4.70692 19.3222 5.5 19.4111 6.36C19.5 7.22 19.2807 8.08692 18.7958 8.8118C18.3109 9.53668 17.5929 10.0644 16.76 10.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="stat-content">
              <h3 className="stat-number">{agents.reduce((sum, agent) => sum + (agent.people?.length || 0), 0)}</h3>
              <p className="stat-label">Total People</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="stat-content">
              <h3 className="stat-number">{agents.reduce((sum, agent) => sum + (agent.onboarded_count || 0), 0)}</h3>
              <p className="stat-label">Total Onboarded</p>
            </div>
          </div>
        </div>

        <div className="create-agent-section">
          <div className="section-card">
            <h2 className="section-title">Create New Agent</h2>
            <CreateAgent onAgentCreated={refreshAgents} />
          </div>
        </div>

        <div className="agents-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 className="section-title">Agent Management</h2>
            
            {pagination && (
              <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>
                Showing {agents.length} of {pagination.total_items} agents
                {pagination.total_pages > 1 && ` (Page ${currentPage} of ${pagination.total_pages})`}
              </div>
            )}
          </div>
          
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'rgba(255,255,255,0.7)' }}>
              Loading agents...
            </div>
          ) : (
            <>
              <div className="agents-grid">
                {agents.map(agent => (
                  <div 
                    key={agent.agent_id} 
                    className="agent-card"
                    style={{ height: '400px', width: '380px' }} // Fixed size for consistency
                    onClick={handleCardClick}
                  >
                    <div className="agent-card-header">
                      <div className="agent-avatar">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </div>

                    <div className="agent-info">
                      <h3 className="agent-name">{agent.email}</h3>
                      <p className="agent-role">Agent</p>
                      <p className="agent-id">ID: {agent.agent_id}</p>
                    </div>

                    <div className="agent-metrics">
                      <div className="metric">
                        <span className="metric-label">Onboarded</span>
                        <span className="metric-value">{agent.onboarded_count}</span>
                      </div>
                      
                      <div className="metric">
                        <span className="metric-label">People</span>
                        <span className="metric-value">{agent.people?.length || 0}</span>
                      </div>
                    </div>

                    <div className="people-list" style={{ maxHeight: '150px', overflowY: 'auto' }}>
                      <h4 className="people-title">People</h4>
                      {agent.people && agent.people.length > 0 ? (
                        <ul className="people-ul">
                          {agent.people.map(p => (
                            <li key={p.id} className="person-item">
                              <span className="person-info">
                                {p.name} (Age: {p.age})
                              </span>
                              <button 
                                className="details-button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setSelectedPerson(p.id)
                                }}
                              >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M1 12S5 4 12 4S23 12 23 12S19 20 12 20S1 12 1 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                                Details
                              </button>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="no-people">No people assigned</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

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
      </div>

      {selectedPerson && (
        <div className="modal">
          <PersonDetails 
            person_id={selectedPerson} 
            adminView 
            onClose={() => setSelectedPerson(null)} 
          />
        </div>
      )}
    </div>
  );
}