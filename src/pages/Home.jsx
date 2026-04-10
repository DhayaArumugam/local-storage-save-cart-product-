import { useState, useContext, useEffect, useRef } from "react";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../CartContext";

function Home() {
  const { products, addToCart } = useContext(CartContext);
  const [counts, setCounts] = useState({});
  const [search, setSearch] = useState("");

  const inputRef = useRef(null);

  //  page load
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const increase = (id) => {
    setCounts((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const decrease = (id) => {
    setCounts((prev) => ({
      ...prev,
      [id]: prev[id] > 0 ? prev[id] - 1 : 0,
    }));
  };

  //  products based on search
  const filteredProducts = products.filter((item) =>
    (item.name || item.title)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="p-4">
      
      
      <div className="mb-6 flex justify-center">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-full max-w-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 place-items-center">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              increase={increase}
              decrease={decrease}
              count={counts[item.id] || 0}
              addToCart={addToCart}
            />
          ))
        ) : (
          <p className="text-gray-500 text-lg">No products found</p>
        )}
      </div>
    </div>
  );
}

export default Home;