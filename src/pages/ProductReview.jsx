import React, { useState } from "react";
import { useLocation } from "react-router-dom";

function ProductReview() {
  const location = useLocation();
  const product = location.state;
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [reviews, setReviews] = useState([]);
  const [selectedReview, setSelectedReview] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !rating || !feedback) {
      alert("Please fill all fields");
      return;
    }

    const newReview = {
      name,
      rating,
      feedback,
    };

    setReviews([...reviews, newReview]);

    // Reset form
    setName("");
    setRating(0);
    setFeedback("");
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-xl">
      <button onClick={() => window.history.back()} className="bg-slate-900 text-white px-4 py-2 rounded hover:bg-slate-800 mb-4">
        ← Back
      </button>
      {/* Product View */}
      <div className="flex flex-col items-center mb-6">
        <img
          src={product.image || product.thumbnail}
          alt={product.name || product.title}
          className="h-40 object-contain mb-3"
        />
        <h2 className="text-xl font-bold">
          {product.name || product.title}
        </h2>
        <p className="text-blue-600 font-semibold text-lg">
          ₹{product.price}
        </p>
      </div>

      {/* Review Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-2 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Star Rating */}
        <div className="flex gap-2 text-2xl cursor-pointer">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => setRating(star)}
              className={star <= rating ? "text-yellow-400" : "text-gray-300"}
            >
              ★
            </span>
          ))}
        </div>

        <textarea
          placeholder="Write your feedback..."
          className="w-full border p-2 rounded"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />

        <button
          type="submit"
          className="bg-slate-900 text-white px-4 py-2 rounded hover:bg-slate-800"
        >
          Submit Review
        </button>
      </form>

      {/* Reviews List */}
      <div className="mt-6">
        <h3 className="text-lg font-bold mb-3">Customer Reviews</h3>

        {reviews.length === 0 ? (
          <p className="text-gray-500">No reviews yet</p>
        ) : (
          reviews.map((rev, index) => (
            <div key={index} className="border p-3 rounded mb-3 cursor-pointer hover:bg-gray-50" onClick={() => { setSelectedReview(rev); setShowModal(true); }}>
              <p className="font-semibold">{rev.name}</p>
              <p className="text-yellow-400">
                {"★".repeat(rev.rating)}
              </p>
              <p className="text-gray-700">{rev.feedback}</p>
            </div>
          ))
        )}
      </div>

      {/* Modal for Review Details */}
      {showModal && selectedReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
            <h3 className="text-lg font-bold mb-4">Review Details</h3>
            <p className="font-semibold mb-2">{selectedReview.name}</p>
            <p className="text-yellow-400 mb-2">
              {"★".repeat(selectedReview.rating)}
            </p>
            <p className="text-gray-700 mb-4">{selectedReview.feedback}</p>
            <button
              onClick={() => setShowModal(false)}
              className="bg-slate-900 text-white px-4 py-2 rounded hover:bg-slate-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductReview; 