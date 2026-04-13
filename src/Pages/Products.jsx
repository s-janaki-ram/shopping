import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { CartContext } from "../context/CartContext";
import './Products.css'

function Products() {
  const [products, setProducts] = useState([]);

  // ✅ get from context (no props)
  const { cart, setCart } = useContext(CartContext);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => {
        setProducts(res.data.products);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  function addToCart(product) {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      const updated = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
      setCart(updated);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  return (
    <div
      className="products-container"
    >
      {products.length === 0 ? (
        <p>Loading...</p>
      ) : (
        products.map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.thumbnail} alt={item.title} className="product-img" />

            <h3>{item.title}</h3>
            <p>₹ {item.price}</p>

            <button onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Products;