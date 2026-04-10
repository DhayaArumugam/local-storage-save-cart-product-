import React from "react";
import { Link } from "react-router-dom";
  
function Navbar() {
  return (
    <nav className="flex items-center bg-blue-600 p-4 text-white font-bold">
  <div className="flex-1"></div>
  <h1 className="flex-1 text-center ">My Store</h1>
  <div className="flex-1 flex justify-end gap-4 text-lg">
    <Link to="/" className="hover:underline">Home</Link>
    <Link to="/add-product" className="hover:underline">Add Product</Link>
    <Link to="/cart" className="hover:underline">Cart</Link>
  </div>
</nav>
    
    
  );
}

export default Navbar;