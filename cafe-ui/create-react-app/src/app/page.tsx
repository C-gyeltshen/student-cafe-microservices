"use client";

import React, { useState, useEffect } from "react";

interface MenuItem {
  id: number;
  name: string;
  price: number;
}

interface CartItem extends MenuItem {
  cartItemId: string;
}

function App() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    // We fetch from the API Gateway's route, not the service directly
    fetch("/api/catalog/items")
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.error("Error fetching items:", err));
  }, []);

  const addToCart = (item: MenuItem) => {
    const cartItem: CartItem = {
      ...item,
      cartItemId: `${item.id}-${Date.now()}-${Math.random()}`,
    };
    setCart((prevCart) => [...prevCart, cartItem]);
  };

  const placeOrder = () => {
    if (cart.length === 0) {
      setMessage("Your cart is empty!");
      return;
    }

    const order = {
      item_ids: cart.map((item) => item.id),
    };

    fetch("/api/orders/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    })
      .then((res) => res.json())
      .then((data) => {
        setMessage(`Order ${data.id} placed successfully!`);
        setCart([]); // Clear cart
      })
      .catch((err) => {
        setMessage("Failed to place order.");
        console.error("Error placing order:", err);
      });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-linear-to-r from-amber-600 to-orange-600 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-4xl font-bold text-white tracking-tight flex items-center gap-3">
            <span className="text-5xl" aria-label="coffee">
              ☕
            </span>{" "}
            Student Cafe
          </h1>
          <p className="text-amber-100 mt-2">
            Delicious food & drinks for students
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Menu Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-amber-100">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span className="text-orange-500" aria-label="food">
                  🍽️
                </span>{" "}
                Menu
              </h2>
              {items.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🍕</div>
                  <p className="text-gray-500">Loading menu items...</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="bg-linear-to-br from-white to-amber-50 rounded-xl p-5 border-2 border-amber-200 hover:border-orange-400 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-semibold text-lg text-gray-800 flex-1">
                          {item.name}
                        </h3>
                        <span className="text-xl font-bold text-orange-600 ml-2">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      <button
                        onClick={() => addToCart(item)}
                        className="w-full bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95"
                      >
                        Add to Cart 🛒
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Cart Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-amber-100 sticky top-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span className="text-orange-500">🛒</span>
                Your Cart
                {cart.length > 0 && (
                  <span className="ml-auto bg-orange-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                    {cart.length}
                  </span>
                )}
              </h2>

              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🛍️</div>
                  <p className="text-gray-500">Your cart is empty</p>
                  <p className="text-sm text-gray-400 mt-2">
                    Add items from the menu!
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
                    {cart.map((item) => (
                      <div
                        key={item.cartItemId}
                        className="bg-linear-to-r from-amber-50 to-orange-50 rounded-lg p-4 border border-amber-200 flex justify-between items-center"
                      >
                        <span className="font-medium text-gray-800">
                          {item.name}
                        </span>
                        <span className="text-orange-600 font-semibold">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t-2 border-amber-200 pt-4 mb-6">
                    <div className="flex justify-between items-center text-xl font-bold">
                      <span className="text-gray-700">Total:</span>
                      <span className="text-orange-600">
                        $
                        {cart
                          .reduce((sum, item) => sum + item.price, 0)
                          .toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={placeOrder}
                    className="w-full bg-linear-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 text-lg"
                  >
                    Place Order 🎉
                  </button>
                </>
              )}

              {message && (
                <div
                  className={`mt-6 p-4 rounded-lg ${
                    message.includes("successfully")
                      ? "bg-green-100 border-2 border-green-300 text-green-800"
                      : "bg-red-100 border-2 border-red-300 text-red-800"
                  }`}
                >
                  <p className="font-semibold text-center">{message}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
