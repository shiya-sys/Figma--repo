import React from "react";

function ClientSay() {
  return (
    <section className="clients">
      <div className="container">

      
        <h1 className="clients-title">What Your Client Says</h1>

        
        <p className="clients-text">
          Whitepace is designed as a collaboration tool for business that is a full project management solution.
        </p>

       
        <div className="clients-grid">

          <div className="card">
            <h3>Oberon</h3>
            <p>Head of Talent Acquisition</p>
            <span>North America</span>
          </div>

          <div className="card">
            <h3>Show Mch</h3>
            <p>Head of Talent Acquisition</p>
            <span>North America</span>
          </div>

          <div className="card">
            <h3>Oberon</h3>
            <p>Head of Talent Acquisition</p>
            <span>North America</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default ClientSay;