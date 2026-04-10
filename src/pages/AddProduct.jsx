import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../CartContext";

function AddProduct() {
  const { setProducts } = useContext(CartContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
    availabalecount: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      name: form.name,
      price: Number(form.price),
      image: form.image,
      availabalecount: Number(form.availabalecount)
    };

    setProducts((prev) => [...prev, newProduct]);
    navigate("/");
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] p-4">
      <form className="bg-white p-8 rounded-xl w-full max-w-md shadow-lg" onSubmit={handleSubmit}>

        <h2 className="text-xl font-bold text-center mb-4">Add Product</h2>

        <label className="block mt-2">Product Name</label>
        <input name="name"  placeholder="Enter a Product" onChange={handleChange} required
          className="w-full p-2 border rounded mt-1" />

        <label className="block mt-2">Price</label>
        <input type="number"  placeholder="Enter a Price" name="price" onChange={handleChange} required
          className="w-full p-2 border rounded mt-1" />

        <label className="block mt-2">Image URL</label>
        <input name="image" placeholder="Enter Image URL" onChange={handleChange} required
          className="w-full p-2 border rounded mt-1" />

        <label className="block mt-2">Count</label>
        <input name="availabalecount" placeholder="Enter Count" onChange={handleChange} required
          className="w-full p-2 border rounded mt-1" />

        <div className="flex justify-between mt-4">
          <button className="bg-red-400 text-white px-4 py-2 rounded hover:bg-red-500">
            Add
          </button>

          <button type="button"
            onClick={() => navigate("/")}
            className="bg-green-300 px-4 py-2 rounded hover:bg-green-400">
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
}

export default AddProduct;