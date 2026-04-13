import './Offers.css';
function Offers() {
  return (
    <div className="page">
      <h1>🔥 Latest Offers</h1>

      <div className="offers-container">
        <div className="offer-card">
          <h3>50% OFF</h3>
          <p>On selected fashion items</p>
        </div>

        <div className="offer-card">
          <h3>Buy 1 Get 1</h3>
          <p>On shoes collection</p>
        </div>

        <div className="offer-card">
          <h3>30% Discount</h3>
          <p>On electronics</p>
        </div>

        <div className="offer-card">
          <h3>Free Delivery</h3>
          <p>On orders above ₹500</p>
        </div>
      </div>
    </div>
  );
}

export default Offers;