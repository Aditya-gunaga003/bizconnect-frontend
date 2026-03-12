import React from "react";
import { FaUsers, FaChartLine, FaCalendarAlt, FaBell } from "react-icons/fa";

function Features() {

return (

<section className="features-section">

<h2>Platform Features</h2>

<div className="features-grid">

<div className="feature-card">
<FaUsers className="feature-icon"/>
<h3>Member Directory</h3>
<p>Find and connect with verified professionals.</p>
</div>

<div className="feature-card">
<FaChartLine className="feature-icon"/>
<h3>Performance Dashboard</h3>
<p>Track referrals and business growth easily.</p>
</div>

<div className="feature-card">
<FaCalendarAlt className="feature-icon"/>
<h3>Meeting Management</h3>
<p>Schedule and manage networking meetings.</p>
</div>

<div className="feature-card">
<FaBell className="feature-icon"/>
<h3>Notifications</h3>
<p>Stay updated with meetings and referrals.</p>
</div>

</div>

</section>

);

}

export default Features;