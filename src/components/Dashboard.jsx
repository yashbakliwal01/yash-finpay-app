import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import profileAvatar from "../assets/profile_avatar.png";
import cashbackIcon from "../assets/cashback.png";
import rewardsIcon from "../assets/rewards.png";
import AIAssistant from "./common/AIAssistant";

import "./Dashboard.css";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);

  // Extract username from email if not present
  const username = user?.username || (user?.email ? user.email.split("@")[0] : "User");

  const [fade, setFade] = useState(true);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Popups
  const [showCashbackPopup, setShowCashbackPopup] = useState(false);
  const [showRewardsPopup, setShowRewardsPopup] = useState(false);

  const [bankDetails, setBankDetails] = useState({
    bankName: "",
    accountNumber: "",
    ifsc: "",
    upiPin: "",
  });

  useEffect(() => {
    const interval = setInterval(() => setFade(prev => !prev), 2000);
    return () => clearInterval(interval);
  }, []);

  const toggleEdit = () => setIsEditOpen(prev => !prev);
  const toggleTheme = () => setIsDarkMode(prev => !prev);

  const handleBankChange = (e) => {
    setBankDetails({ ...bankDetails, [e.target.name]: e.target.value });
  };

  const saveBankDetails = () => {
    console.log("Bank details saved:", bankDetails);
    setIsEditOpen(false);
  };

  return (
    <div className={`dashboard-container ${isDarkMode ? "dark" : "light"}`}>
      {/* Navbar */}
      <header className="dashboard-navbar">
        <div className="nav-left" onClick={() => window.location.reload()}>
          <div className="logo">FinPay<span className="logo-accent">.</span></div>
          <div className="nav-sub">Secure · Fast · Global</div>
        </div>
        <div className="nav-right profile-section">
          <img src={profileAvatar} alt="Profile" className="profile-avatar" />
          <div className="profile-dropdown">
            <p><strong>{username}</strong></p>
            <p>{user?.email}</p>
            <button onClick={toggleEdit}>Edit Profile / Bank Details</button>
            <button onClick={toggleTheme}>
              {isDarkMode ? "Light Mode" : "Dark Mode"}
            </button>
            <button onClick={logout}>Logout</button>
          </div>
        </div>
      </header>

      {/* Edit Modal */}
      {isEditOpen && (
        <div className="edit-modal">
          <h3>Edit Profile</h3>
          <input
            type="text"
            name="bankName"
            value={bankDetails.bankName}
            onChange={handleBankChange}
            placeholder="Bank Name"
          />
          <input
            type="text"
            name="accountNumber"
            value={bankDetails.accountNumber}
            onChange={handleBankChange}
            placeholder="Account Number"
          />
          <input
            type="text"
            name="ifsc"
            value={bankDetails.ifsc}
            onChange={handleBankChange}
            placeholder="IFSC Code"
          />
          <input
            type="password"
            name="upiPin"
            value={bankDetails.upiPin}
            onChange={handleBankChange}
            placeholder="Set UPI PIN"
          />
          <button onClick={saveBankDetails}>Save</button>
        </div>
      )}

      {/* Floating Dashboard Section */}
      <div className="dashboard-floating">
        <div className="animated-lines" aria-hidden>
          <span className="line line1" />
          <span className="line line2" />
          <span className="line line3" />
        </div>

        <div className="balance-card">
          <div className="balance-left">
            <div className="balance-label">Available Balance</div>
            <div className="balance-amount">$1,250.75</div>
          </div>
          <div className="balance-actions">
            <button className="btn-primary" onClick={() => {}}>Pay</button>
            <button className="btn-secondary" onClick={() => {}}>Request</button>
          </div>
        </div>

        {/* Welcome message */}
        <div className={`welcome-text ${fade ? "fade-in" : "fade-out"}`}>
          Welcome, <span className="username">{username}</span>
        </div>

        {/* Dashboard cards section */}
        <div className="dashboard-card">
          <h3>Recent Activity</h3>
          <p className="muted">No recent transactions — start by sending or requesting funds.</p>
        </div>

        {/* Rewards & Cashback Buttons */}
        <div className="rewards-section">
          <div className="reward-btn cashback" onClick={() => setShowCashbackPopup(true)}>
            <img src={cashbackIcon} alt="Cashback" />
            <span>Cashback</span>
          </div>
          <div className="reward-btn rewards" onClick={() => setShowRewardsPopup(true)}>
            <img src={rewardsIcon} alt="Rewards" />
            <span>Rewards</span>
          </div>
        </div>

        <AIAssistant />
      </div>

      {/* Cashback Popup */}
      {showCashbackPopup && (
        <div className="popup-overlay" onClick={() => setShowCashbackPopup(false)}>
          <div className="popup-content" onClick={e => e.stopPropagation()}>
            <h3>Cashback Details</h3>
            <p>You have earned $25 cashback this month!</p>
            <button onClick={() => setShowCashbackPopup(false)}>Close</button>
          </div>
        </div>
      )}

      {/* Rewards Popup */}
      {showRewardsPopup && (
        <div className="popup-overlay" onClick={() => setShowRewardsPopup(false)}>
          <div className="popup-content" onClick={e => e.stopPropagation()}>
            <h3>Rewards Details</h3>
            <p>You have 150 reward points available!</p>
            <button onClick={() => setShowRewardsPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
