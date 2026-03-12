import React from "react";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        Biz<span>Connect</span>
      </div>

      <ul className="nav-links">
        <li>About</li>
        <li>Chapters</li>
        <li>Contact</li>
      </ul>

      <div className="nav-buttons">
        <button className="login-btn">Login</button>
        <button className="join-btn">Join Now</button>
      </div>

    </nav>
  );
}

export default Navbar;