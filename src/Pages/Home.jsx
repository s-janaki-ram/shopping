import { useEffect, useState } from "react";
import axios from "axios";
import './Home.css';

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products?limit=6")
      .then((res) => setProducts(res.data.products))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>

      {/* Hero Section */}
      <div className="hero">
        <h1>Welcome to Shopping App 🛒</h1>
        <p>Best deals, best prices!</p>
      </div>

      {/* Featured Products */}
      <h2 style={{ textAlign: "center" }}>Featured Products</h2>

      <div className="products-container">
        {products.map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.thumbnail} />

            <h3>{item.title}</h3>
            <p>₹ {item.price}</p>
          </div>
        ))}
      </div>

      {/* Offers Section */}
      <div className="offers">
        <h2>🔥 Special Offers</h2>
        <p>Up to 50% OFF on selected items</p>
      </div>

    </div>
  );
}

export default Home;