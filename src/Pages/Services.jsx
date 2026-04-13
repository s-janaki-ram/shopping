import './Services.css'
function Services() {
  return (
    <div className="page">
      <h1>Our Services</h1>

      <div className="service-list">
        <div className="service-card">
          <h3>🚚 Fast Delivery</h3>
          <p>Get your products delivered within 2-3 days.</p>
        </div>

        <div className="service-card">
          <h3>💳 Secure Payment</h3>
          <p>100% secure and safe payment options.</p>
        </div>

        <div className="service-card">
          <h3>🔄 Easy Returns</h3>
          <p>7-day easy return policy for all items.</p>
        </div>

        <div className="service-card">
          <h3>📞 24/7 Support</h3>
          <p>We are here to help anytime.</p>
        </div>
      </div>
    </div>
  );
}

export default Services;