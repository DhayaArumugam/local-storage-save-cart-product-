import { useContext } from "react";
import { CartContext } from "../CartContext";

function Cart() {
  const { cartItems, removeFromCart } = useContext(CartContext);

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleBuy = (item) => {
    alert(
      `Product: ${item.name}\nPrice: ₹${item.price}\nQuantity: ${item.quantity}\nTotal: ₹${item.price * item.quantity}`
    );
  };

  const handleCheckout = () => {
    const summary = cartItems
      .map(
        (item) =>
          `${item.name} (x${item.quantity}) - ₹${item.price * item.quantity}`
      )
      .join("\n");

    alert(`Order Summary:\n\n${summary}\n\nGrand Total: ₹${totalAmount}`);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Cart</h1>
          <button onClick={() => window.history.back()} className="bg-slate-900 text-white px-4 py-2 rounded hover:bg-slate-800 mb-4">
        ← Back
      </button>
      {cartItems.length === 0 ? (
        <p className="text-gray-600">No items in cart</p>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-gray-100 p-4 rounded shadow flex gap-4 items-center"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-contain rounded"
                />
              )}

              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-600">
                  Price: ₹{item.price}
                </p>
                <p>Quantity: {item.quantity}</p>
                <p className="text-green-600 font-bold">
                  Total: ₹{item.price * item.quantity}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => handleBuy(item)}
                  className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                >
                  Buy
                </button>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {/* Grand Total + Checkout */}
          <div className="bg-white p-4 rounded shadow-md">
            <div className="text-right text-lg font-semibold mb-3">
              Grand Total: ₹{totalAmount}
            </div>

            <div className="text-right">
              <button
                onClick={handleCheckout}
                className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;