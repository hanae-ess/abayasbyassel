import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getOrder } from "../services/api";
import toast from "react-hot-toast";

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const response = await getOrder(id);
      setOrder(response.data.data);
    } catch (error) {
      toast.error("Failed to load order");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl">Order not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="container">
        <h1 className="text-3xl font-bold mb-8">Order Details</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Order Items */}
          <div className="md:col-span-2 space-y-6">
            {/* Status */}
            <div className="bg-secondary p-6 rounded-lg">
              <h2 className="text-xl font-bold mb-4">Order Status</h2>
              <p className={`text-lg font-semibold ${
                order.status === "delivered"
                  ? "text-green-600"
                  : order.status === "shipped"
                  ? "text-blue-600"
                  : "text-yellow-600"
              }`}>
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </p>
              {order.trackingNumber && (
                <p className="mt-2 text-gray-600">
                  Tracking: {order.trackingNumber}
                </p>
              )}
            </div>

            {/* Items */}
            <div className="bg-secondary p-6 rounded-lg">
              <h2 className="text-xl font-bold mb-4">Order Items</h2>
              <div className="space-y-4">
                {order.items.map((item, i) => (
                  <div key={i} className="flex justify-between items-center border-b pb-4">
                    <div>
                      <p className="font-semibold">{item.product.name}</p>
                      <p className="text-sm text-gray-600">
                        Size: {item.size} | Color: {item.color}
                      </p>
                      <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-secondary p-6 rounded-lg">
              <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
              <p className="font-semibold">{order.shippingAddress.fullName}</p>
              <p className="text-gray-600">{order.shippingAddress.street}</p>
              <p className="text-gray-600">
                {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
              </p>
              <p className="text-gray-600">{order.shippingAddress.country}</p>
              <p className="text-gray-600 mt-2">Phone: {order.shippingAddress.phone}</p>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-secondary p-6 rounded-lg h-fit">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-3 border-b pb-4 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>${order.shippingCost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>${order.tax.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-between text-xl font-bold mb-4">
              <span>Total</span>
              <span className="text-accent">${order.totalPrice.toFixed(2)}</span>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              <span className="font-semibold">Payment Method:</span> {" "}
              {order.paymentMethod === "cod" ? "Cash on Delivery" : order.paymentMethod}
            </p>
            <p className="text-sm text-gray-600">
              Order Date: {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
