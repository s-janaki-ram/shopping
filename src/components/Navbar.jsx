import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import './Navbar.css';

function Navbar() {

  // ✅ get cart from context
  const { cart } = useContext(CartContext);

  // total quantity count
  const totalItems = cart.reduce(
    (acc, item) => acc + (item.quantity || 1),
    0
  );

  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>
      <Link to="/services">Services</Link>
      <Link to="/offers">Offers</Link>

      {/* 🛒 Cart with count */}
      <Link to="/cart">
        Cart ({totalItems})
      </Link>
    </nav>
  );
}

export default Navbar;