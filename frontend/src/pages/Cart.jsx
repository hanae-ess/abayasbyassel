import React from "react";
import { Link } from "react-router-dom";
import Delete from "@mui/icons-material/Delete";
import Add from "@mui/icons-material/Add";
import Remove from "@mui/icons-material/Remove";
import { useStore } from "../context/store";

const Cart = () => {
  const cart = useStore((state) => state.cart);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const updateCartItem = useStore((state) => state.updateCartItem);

  const subtotal = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-white py-12">
        <div className="container text-center">
          <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
          <p className="text-gray-600 mb-6">Your cart is empty</p>
          <Link to="/shop" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="container">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="md:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.product._id}-${item.size}-${item.color}`}
                className="bg-secondary p-4 rounded-lg flex gap-4"
              >
                <img
                  src={item.product.images?.[0] || "/placeholder.jpg"}
                  alt={item.product.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{item.product.name}</h3>
                  <p className="text-sm text-gray-600">
                    Size: {item.size} | Color: {item.color}
                  </p>
                  <p className="font-bold text-accent">${item.product.price}</p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() =>
                      removeFromCart(
                        item.product._id,
                        item.size,
                        item.color
                      )
                    }
                    className="text-red-500 hover:text-red-700"
                  >
                    <Delete />
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        updateCartItem(
                          item.product._id,
                          Math.max(1, item.quantity - 1),
                          item.size,
                          item.color
                        )
                      }
                      className="p-1 hover:bg-white rounded"
                    >
                      <Remove fontSize="small" />
                    </button>
                    <span className="w-8 text-center font-bold">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateCartItem(
                          item.product._id,
                          item.quantity + 1,
                          item.size,
                          item.color
                        )
                      }
                      className="p-1 hover:bg-white rounded"
                    >
                      <Add fontSize="small" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-secondary p-6 rounded-lg h-fit">
            <h3 className="text-xl font-bold mb-6">Order Summary</h3>
            <div className="space-y-3 mb-6 border-b pb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? (
                    <span className="text-green-600 font-semibold">FREE</span>
                  ) : (
                    `$${shipping.toFixed(2)}`
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax (10%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-between text-xl font-bold mb-6">
              <span>Total</span>
              <span className="text-accent">${total.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="btn btn-accent w-full text-center">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
