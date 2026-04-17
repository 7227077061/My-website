import React, { useState } from "react";

const products = [
  {
    id: 1,
    name: "Modern Sofa",
    price: 25000,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7",
    category: "Sofa",
  },
  {
    id: 2,
    name: "Luxury Bed",
    price: 30000,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    category: "Bed",
  },
  {
    id: 3,
    name: "Office Chair",
    price: 7000,
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8",
    category: "Chair",
  },
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState(null);

  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const getTotal = () =>
    cart.reduce((total, item) => total + item.price * item.qty, 0);

  // 🔥 Product Detail Page
  if (selected) {
    return (
      <div className="p-6">
        <button onClick={() => setSelected(null)} className="mb-4">
          ⬅ Back
        </button>

        <div className="flex gap-10">
          <img src={selected.image} className="w-96 rounded shadow" />

          <div>
            <h1 className="text-3xl font-bold">{selected.name}</h1>
            <p className="text-xl text-gray-600 mt-2">₹{selected.price}</p>

            <button
              onClick={() => addToCart(selected)}
              className="mt-5 bg-yellow-400 px-6 py-2 rounded hover:bg-yellow-500"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Navbar */}
      <div className="bg-black text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">FurniShop</h1>
        <input
          placeholder="Search furniture..."
          className="px-3 py-1 text-black rounded w-1/3"
        />
        <div>Cart ({cart.length})</div>
      </div>

      {/* Hero Section */}
      <div className="bg-white p-10 text-center shadow">
        <h1 className="text-4xl font-bold">Best Furniture Deals</h1>
        <p className="text-gray-500 mt-2">
          Upgrade your home with modern furniture
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white p-4 rounded shadow hover:shadow-xl hover:scale-105 transition cursor-pointer"
            onClick={() => setSelected(p)}
          >
            <img
              src={p.image}
              className="h-48 w-full object-cover rounded"
            />

            <h3 className="mt-2 font-semibold">{p.name}</h3>
            <p className="text-gray-600">₹{p.price}</p>

            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(p);
              }}
              className="mt-2 w-full bg-yellow-400 py-1 rounded hover:bg-yellow-500"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Cart Section */}
      <div className="bg-white m-6 p-4 rounded shadow">
        <h2 className="font-bold text-lg mb-2">Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="flex justify-between">
              <span>{item.name} x {item.qty}</span>
              <span>₹{item.price * item.qty}</span>
            </div>
          ))
        )}

        <hr className="my-2" />
        <h3 className="font-bold">Total: ₹{getTotal()}</h3>
      </div>

      {/* Footer */}
      <div className="bg-black text-white text-center p-4">
        © 2026 FurniShop
      </div>
    </div>
  );
}