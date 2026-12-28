import React from "react";
import styles from "./Header.module.css";
import { FiLogOut } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ✅ Get current user from Redux
  const { user } = useSelector((store) => store.auth);

  // Helper function to capitalize first letter
  const capitalizeFirstLetter = (name) => {
    if (!name) return "";
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  const handleLogout = () => {
    // Redux state clear
    dispatch(logout());

    // LocalStorage clear
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    // Redirect to login page
    navigate("/");
  };

  return (
    <header className={styles.header}>
      {/* Left side: Welcome user */}
      <div className={styles.welcome}>
        {user ? `Welcome, ${capitalizeFirstLetter(user.name)}!` : "Welcome!"}
      </div>

      {/* Right side: Logout */}
      <button className={styles.logoutBtn} onClick={handleLogout}>
        <FiLogOut className={styles.icon} />
        <span>Logout</span>
      </button>
    </header>
  );
}

export default Header;
