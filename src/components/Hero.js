import React from "react";
import { FaUsers, FaHandshake, FaChartLine } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>
          Grow Your Business Through <span>Trusted Referrals</span>
        </h1>

        <p>
          Connect with professionals, exchange quality referrals,
          and grow your business through structured networking.
        </p>

        <div className="hero-buttons">
          <button className="primary">Join as Member</button>
          <button className="secondary">Login</button>
        </div>

        <div className="stats">

          <div className="stat">
            <FaUsers className="icon"/>
            <h3>1000+</h3>
            <p>Active Members</p>
          </div>

          <div className="stat">
            <FaHandshake className="icon"/>
            <h3>5000+</h3>
            <p>Referrals Shared</p>
          </div>

          <div className="stat">
            <FaChartLine className="icon"/>
            <h3>₹10M+</h3>
            <p>Business Generated</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;