import React from "react";
import { useNavigate } from "react-router-dom";

function ProductCard({ item, increase, decrease, count, addToCart }) {
  const navigate = useNavigate();
  const handleAddToCart = () => {
    if (count > 0) {
      addToCart({
        id: item.id,
        name: item.name || item.title,
        price: item.price,
        image: item.image || item.thumbnail,
        quantity: count
      });
    }
  };

  return (
    <div className="bg-white-100 rounded-xl p-4 flex flex-col items-center shadow-md 
                    hover:shadow-xl transform hover:-translate-y-2 transition w-full max-w-sm">
      <img
        src={item.image || item.thumbnail}
        alt={item.name || item.title}
        className="h-40 mx-auto object-contain mb-4 hover:scale-110"
      />

      <h2 className="text-lg font-semibold text-center mb-2 line-clamp-2">
        {item.name || item.title}
      </h2>

      <p className="text-blue-600 font-bold text-lg text-center">
        ₹{item.price}
      </p>
      <span className="text-gray-500 text-lg text-center block mb-4">
        Stock Available: {item.availabalecount || 10}
      </span>
      <div className="flex items-center justify-center text-lg text-center gap-3 my-3">
        <button
          onClick={() => decrease(item.id)}
          className=" px-3 py-1 rounded hover:bg-sky-400 active:scale-95"
        >
          -
        </button>

        <span className="font-bold">{count}</span>

        <button
          onClick={() => increase(item.id)}
          className=" px-3 py-1 rounded hover:bg-sky-400 active:scale-95"
        >
          +
        </button>
      </div>

      <div className="flex justify-center items-center gap-3 my-5">
        <button
          onClick={handleAddToCart}
          className="bg-yellow-500 hover:bg-yellow-600  text-white font-bold py-2 px-4 rounded"
        >
          Add to Cart
        </button>
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded">
          Buy Now
        </button>
      </div>
      <span
  onClick={() => navigate(`/review/${item.id}`, { state: item })}
  className=" font-bold py-2 px-4 rounded"
>
  Review
</span>
    </div>
  );                      
}

export default ProductCard;