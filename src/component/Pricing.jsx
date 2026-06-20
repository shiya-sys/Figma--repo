function Pricing() {
  return (
    <div className="pricing">

      <div className="container">

        
        <h2 className="pricing-title">Choose Your Plan</h2>

        <p className="pricing-subtitle">
          Whether you want to get organized, keep your personal life on track,
          or boost workplace productivity.
        </p>

        
        <div className="pricing-grid">

         
          <div className="card">
            <h3>Free</h3>
            <h1>$0</h1>

            <ul>
              <li>Basic features</li>
              <li>Limited storage</li>
              <li>Email support</li>
              <li>No advanced tools</li>
            </ul>

            <button className="card-btn">Get Started</button>
          </div>

          <div className="card active">
            <h3>Personal</h3>
            <h1>$11.99</h1>

            <ul>
              <li>Team collaboration</li>
              <li>Admin controls</li>
              <li>24/7 support</li>
              <li>Custom integrations</li>
            </ul>

            <button className="card-btn">Try Now</button>
          </div>

         
          <div className="card">
            <h3>Organization</h3>
            <h1>$49.99</h1>

            <ul>
              <li>All free features</li>
              <li>Unlimited storage</li>
              <li>Priority support</li>
              <li>Advanced tools</li>
            </ul>

            <button className="card-btn">Contact</button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Pricing;