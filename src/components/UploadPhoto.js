import React, { useState, useRef } from "react";
import { uploadPhoto } from "../api";
import "../frontend/UploadPhoto.css";

export default function UploadPhoto({ person_id, agent_id, onUploaded }) {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  const buttonRef = useRef(null);

  async function handleUpload(e) {
    e.preventDefault();
    setMsg("");
    if (!file) return setMsg("Please select a photo");
    const res = await uploadPhoto(person_id, agent_id, file);
    if (res.url) {
      setFile(null);
      setMsg("Photo uploaded!");
      onUploaded && onUploaded();
    } else {
      setMsg(res.msg || "Error uploading photo");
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
    <div className="upload-photo-container">
      <h5 className="form-title">Upload Photo</h5>
      <form onSubmit={handleUpload} className="inline-form">
        <div className="input-group">
          <input 
            type="file" 
            accept="image/*" 
            onChange={e => setFile(e.target.files[0])} 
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
          Upload
        </button>
      </form>
      {msg && <span className={`form-msg ${msg === "Photo uploaded!" ? "success" : "error"}`}>{msg}</span>}
    </div>
  );
}