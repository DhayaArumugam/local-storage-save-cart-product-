
import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AddProduct from "./pages/AddProduct";
import Cart from "./pages/Cart";
import { CartProvider } from "./CartContext";
import ProductReview from "./pages/ProductReview";


function App() {
  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add-product" element={<AddProduct />} />
            <Route path="/cart" element={<Cart />} />   
            <Route path="/review/:id" element={<ProductReview />} />        
          </Routes>
        </main>

        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;