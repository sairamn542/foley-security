import React, { useState } from "react";
import "./register.css";

function Registers() {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="register-wrapper">
      {/* Tabs */}
      <div className="register-tabs">
        <div
          className={`tab ${activeTab === "login" ? "active" : ""}`}
          onClick={() => setActiveTab("login")}
        >
          Login
        </div>
        <div
          className={`tab ${activeTab === "register" ? "active" : ""}`}
          onClick={() => setActiveTab("register")}
        >
          Register
        </div>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === "login" && (
          <form className="form-box fade-in">
            <h2 className="form-title">Welcome Back</h2>
            <input type="email" placeholder="Email Address" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Login</button>
          </form>
        )}

        {activeTab === "register" && (
          <form className="form-box fade-in">
            <h2 className="form-title">Create an Account</h2>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email Address" required />
            <input type="password" placeholder="Password" required />
            <button type="submit">Register</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Registers;
