import React, { useEffect, useState, useRef } from "react";
import { getPersonDetails, getAdminPerson } from "../api";
import AddReview from "./AddReview";
import UploadPhoto from "./UploadPhoto";
import "../frontend/PersonDetails.css";

export default function PersonDetails({ person_id, agent_id, adminView, onClose }) {
  const [details, setDetails] = useState(null);
  const [expandedImage, setExpandedImage] = useState(null);
  const detailsRef = useRef(null);

  useEffect(() => {
    if (adminView) {
      getAdminPerson(person_id).then(setDetails);
    } else {
      getPersonDetails(person_id).then(setDetails);
    }
  }, [person_id, adminView]);

  // Create animated background elements
  useEffect(() => {
    const createRandomParticle = () => {
      const animatedBg = document.querySelector('.person-details-animated-bg');
      if (!animatedBg) return;

      const particle = document.createElement('div');
      particle.classList.add('person-particle');
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 10 + 's';
      particle.style.animationDuration = (6 + Math.random() * 8) + 's';
      
      animatedBg.appendChild(particle);
      
      // Remove particle after animation cycle
      setTimeout(() => {
        if (particle.parentNode) {
          particle.remove();
        }
      }, 16000);
    };

    // Create new particles periodically
    const particleInterval = setInterval(createRandomParticle, 2500);

    return () => {
      clearInterval(particleInterval);
    };
  }, []);

  // Handle section click effects
  const handleSectionClick = (e) => {
    const section = e.currentTarget;
    
    // Add clicked class for golden effect
    section.classList.add('section-clicked');
    
    // Create ripple effect
    const ripple = document.createElement('div');
    ripple.classList.add('section-ripple');
    
    const rect = section.getBoundingClientRect();
    const size = 35;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    section.appendChild(ripple);
    
    // Remove ripple after animation
    setTimeout(() => {
      if (ripple.parentNode) {
        ripple.remove();
      }
    }, 500);
    
    // Remove clicked class after a delay
    setTimeout(() => {
      section.classList.remove('section-clicked');
    }, 1500);
  };

  // Handle image click to expand
  const handleImageClick = (photoUrl) => {
    setExpandedImage(photoUrl);
  };

  // Close expanded image
  const handleCloseExpandedImage = () => {
    setExpandedImage(null);
  };

  if (!details) {
    return (
      <div className="person-details-container">
        <div className="person-details-animated-bg">
          <div className="person-floating-orb"></div>
          <div className="person-floating-orb"></div>
          <div className="person-floating-orb"></div>
        </div>
        <div className="person-details loading-state">
          <div className="loading-content">
            <div className="loading-spinner">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 12A9 9 0 1 1 12 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p>Loading person details...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="person-details-container">
      {/* Animated Background */}
      <div className="person-details-animated-bg">
        <div className="person-floating-orb"></div>
        <div className="person-floating-orb"></div>
        <div className="person-floating-orb"></div>
        <div className="person-floating-orb"></div>
        <div className="person-geometric-shape"></div>
        <div className="person-geometric-shape"></div>
      </div>

      <div className="person-details" ref={detailsRef}>
        {/* Header */}
        <div className="person-details-header">
          <div className="person-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h4 className="person-name">
            {details.person ? details.person.name : details.name}'s Details
          </h4>
          <button className="close-btn" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Basic Info Section */}
        <div className="info-section" onClick={handleSectionClick}>
          <div className="info-grid">
            <div className="info-item">
              <div className="info-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="info-content">
                <span className="info-label">Age</span>
                <span className="info-value">{details.person ? details.person.age : details.age}</span>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 20L17 4M17 20L7 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="info-content">
                <span className="info-label">Height</span>
                <span className="info-value">{details.person ? details.person.height : details.height}</span>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 22H22L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="info-content">
                <span className="info-label">Weight</span>
                <span className="info-value">{details.person ? details.person.weight : details.weight}</span>
              </div>
            </div>
          </div>
        </div>

        {adminView ? (
          <>
            {/* Admin Reviews Section */}
            <div className="content-section" onClick={handleSectionClick}>
              <div className="section-header">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <h5>Reviews</h5>
              </div>
              <ul className="reviews-list">
                {details.reviews.map((r, i) => (
                  <li key={i} className="review-item">
                    <div className="review-content">{r.text}</div>
                    <div className="review-date">{r.timestamp.split("T")[0]}</div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Admin Photos Section */}
            <div className="content-section" onClick={handleSectionClick}>
              <div className="section-header">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth="2"/>
                  <polyline points="21,15 16,10 5,21" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <h5>Photos</h5>
              </div>
              <div className="photo-grid">
                {details.photos.map((p, i) => (
                  <div key={i} className="photo-item" onClick={() => handleImageClick(p.url)}>
                    <img src={p.url} alt="Person" />
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Agent Reviews Section */}
            <div className="content-section" onClick={handleSectionClick}>
              <div className="section-header">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <h5>Reviews by Date</h5>
              </div>
              <div className="reviews-by-date">
                {Object.keys(details.reviews_by_date).map(date => (
                  <div key={date} className="date-group">
                    <div className="date-header">{date}</div>
                    <ul className="reviews-list">
                      {details.reviews_by_date[date].map(r => (
                        <li key={r.id} className="review-item">
                          <div className="review-content">{r.text}</div>
                          <div className="review-time">{r.time}</div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Agent Photos Section */}
            <div className="content-section" onClick={handleSectionClick}>
              <div className="section-header">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth="2"/>
                  <polyline points="21,15 16,10 5,21" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <h5>Photos</h5>
              </div>
              <div className="photo-grid">
                {details.photos.map((p, i) => (
                  <div key={i} className="photo-item" onClick={() => handleImageClick(p.url)}>
                    <img src={p.url} alt="Person" />
                  </div>
                ))}
              </div>
            </div>

            {/* Action Components */}
            <div className="actions-section">
              <AddReview 
                person_id={person_id} 
                agent_id={agent_id} 
                onAdded={() => getPersonDetails(person_id).then(setDetails)} 
              />
              <UploadPhoto 
                person_id={person_id} 
                agent_id={agent_id} 
                onUploaded={() => getPersonDetails(person_id).then(setDetails)} 
              />
            </div>
          </>
        )}

        {/* Stats Section */}
        {!adminView && details.stats && (
          <div className="stats-section" onClick={handleSectionClick}>
            <div className="section-header">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <h5>Statistics</h5>
            </div>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">{details.stats.total_reviews}</div>
                <div className="stat-label">Reviews</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{details.stats.total_photos}</div>
                <div className="stat-label">Photos</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{details.stats.days_tracked}</div>
                <div className="stat-label">Days Tracked</div>
              </div>
            </div>
          </div>
        )}

        {/* Expanded Image Modal */}
        {expandedImage && (
          <div className="expanded-image-modal">
            <div className="expanded-image-container">
              <img src={expandedImage} alt="Expanded Person" className="expanded-image" />
              <button className="expanded-image-close-btn" onClick={handleCloseExpandedImage}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}