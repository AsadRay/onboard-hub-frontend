import React, { useState, useRef, useEffect } from "react";
import { onboardPerson } from "../api";
import "../frontend/OnboardPerson.css";

export default function OnboardPerson({ agent_id, onOnboard }) {
  const [fields, setFields] = useState({ name: "", age: "", height: "", weight: "" });
  const [msg, setMsg] = useState("");
  const buttonRef = useRef(null);

  function handleChange(e) {
    setFields({ ...fields, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg("");
    const res = await onboardPerson(fields, agent_id);
    if (res.id) {
      setMsg("Person onboarded!");
      setFields({ name: "", age: "", height: "", weight: "" });
      onOnboard && onOnboard();
    } else {
      setMsg(res.msg || "Error");
    }
  }

  // Auto-clear msg after 2 seconds
  useEffect(() => {
    if (msg) {
      const timer = setTimeout(() => {
        setMsg("");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [msg]);

  // Handle button click effect
  const handleButtonClick = (e) => {
    const button = e.currentTarget;

    // Add clicked class for effect
    button.classList.add("clicked");

    // Create ripple effect
    const ripple = document.createElement("div");
    ripple.classList.add("click-ripple");

    const rect = button.getBoundingClientRect();
    const size = 40;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";

    button.appendChild(ripple);

    // Remove ripple after animation
    setTimeout(() => {
      if (ripple.parentNode) {
        ripple.remove();
      }
    }, 600);

    // Remove clicked class after a delay
    setTimeout(() => {
      button.classList.remove("clicked");
    }, 2000);
  };

  return (
    <div className="onboard-person-container">
      <h5 className="form-title">Onboard New Person</h5>
      <form onSubmit={handleSubmit} className="inline-form">
        <div className="input-group">
          <input
            name="name"
            value={fields.name}
            onChange={handleChange}
            placeholder="Name"
            required
            className="form-input"
          />
        </div>
        <div className="input-group">
          <input
            name="age"
            value={fields.age}
            onChange={handleChange}
            placeholder="Age"
            type="number"
            required
            className="form-input"
          />
        </div>
        <div className="input-group">
          <input
            name="height"
            value={fields.height}
            onChange={handleChange}
            placeholder="Height"
            required
            className="form-input"
          />
        </div>
        <div className="input-group">
          <input
            name="weight"
            value={fields.weight}
            onChange={handleChange}
            placeholder="Weight"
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
          Onboard
        </button>
      </form>
      {msg && (
        <span
          className={`form-msg ${
            msg === "Person onboarded!" ? "success" : "error"
          }`}
        >
          {msg}
        </span>
      )}
    </div>
  );
}
