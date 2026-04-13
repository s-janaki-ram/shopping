import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import Services from "./Pages/Services";
import Offers from "./Pages/Offers";
import Cart from "./Pages/Cart";
import { useState } from "react";
import Footer from "./components/Footer";

function App(){
  return(
    <>
     <div className="app">
    <BrowserRouter>
    <Navbar />
    <div className="content">
      <Routes>
       <Route path="/" element={<Home />} />
       <Route path="/products" element={<Products />} />
       <Route path="/services" element={<Services />} />
       <Route path="/offers" element={<Offers />} />
       <Route path="/cart" element={<Cart />} />
    </Routes>

    </div>
    <Footer />
    </BrowserRouter>
     </div>
    </>
  )

}
export default App;