import React from "react";
import { FaUserTie, FaStore, FaHandshake, FaBriefcase, FaRocket } from "react-icons/fa";

function Audience() {

return (

<section className="audience-section">

<h2>Built for Professionals Who Want to Grow</h2>

<div className="audience-grid">

<div className="audience-card">
<FaUserTie className="audience-icon"/>
<p>Entrepreneurs expanding their network</p>
</div>

<div className="audience-card">
<FaStore className="audience-icon"/>
<p>Small business owners seeking leads</p>
</div>

<div className="audience-card">
<FaHandshake className="audience-icon"/>
<p>Service providers building trust</p>
</div>

<div className="audience-card">
<FaBriefcase className="audience-icon"/>
<p>Consultants relying on referrals</p>
</div>

<div className="audience-card">
<FaRocket className="audience-icon"/>
<p>Startups looking for visibility</p>
</div>

</div>

</section>

)

}

export default Audience