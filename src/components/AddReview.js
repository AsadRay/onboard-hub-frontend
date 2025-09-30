import React, { useState, useRef } from "react";
import { addReview } from "../api";
import "../frontend/AddReview.css";

export default function AddReview({ person_id, agent_id, onAdded }) {
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  const buttonRef = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg("");
    const res = await addReview(person_id, text);
    if (res.msg === "Review added") {
      setText("");
      setMsg("Review added!");
      onAdded && onAdded();
    } else {
      setMsg(res.msg || "Error");
    }
  }

  // Handle button click effect
  const handleButtonClick = (e) => {
    const button = e.currentTarget;
    
    // Add clicked class for effect
    button.classList.add('clicked');
    
    // Create ripple effect
    const ripple = document.createElement('div');
    ripple.classList.add('click-ripple');
    
    const rect = button.getBoundingClientRect();
    const size = 40;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    button.appendChild(ripple);
    
    // Remove ripple after animation
    setTimeout(() => {
      if (ripple.parentNode) {
        ripple.remove();
      }
    }, 600);
    
    // Remove clicked class after a delay
    setTimeout(() => {
      button.classList.remove('clicked');
    }, 2000);
  };

  return (
    <div className="add-review-container">
      <h5 className="form-title">Add Review</h5>
      <form onSubmit={handleSubmit} className="inline-form">
        <div className="input-group">
          <input 
            value={text} 
            onChange={e => setText(e.target.value)} 
            placeholder="Add review..." 
            required 
            className="form-input"
          />
        </div>
        <button 
          type="submit" 
          className="submit-button" 
          ref={buttonRef}
          onClick={handleButtonClick}
        >
          Add
        </button>
      </form>
      {msg && <span className={`form-msg ${msg === "Review added!" ? "success" : "error"}`}>{msg}</span>}
    </div>
  );
}