import React, { useEffect, useState } from "react";
import Login from "./components/Login";
import AdminDashboard from "./components/AdminDashboard";
import AgentDashboard from "./components/AgentDashboard";
import "./styles.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [token,setToken] = useState(null)
   const role = localStorage.getItem("role");
  useEffect(() =>{
    const isValidUser = localStorage.getItem("token");
   
    if(isValidUser){
      setToken(isValidUser)
      setUser( role )
      
    }
  },[])

  function handleLogout() {
    setUser(null);
  }

  if (!token) return <Login onLogin={setUser} />;

  return (
    <div className="app-container">

      {role === "admin" ? (
        <AdminDashboard admin={user} />
      ) : (
        <AgentDashboard agent={user} />
      )}
    </div>
  );
}