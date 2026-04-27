import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../context/store";
import { getOrders, updateProfile, getProfile } from "../services/api";
import toast from "react-hot-toast";

const Account = () => {
  const navigate = useNavigate();
  const user = useStore((state) => state.user);
  const setAuth = useStore((state) => state.setAuth);
  const [tab, setTab] = useState("orders");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
  });

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (tab === "orders") {
      fetchOrders();
    }
  }, [tab, user, navigate]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await getOrders();
      setOrders(response.data.data);
    } catch (error) {
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await updateProfile(profileData);
      const profile = await getProfile();
      setAuth(localStorage.getItem("token"), profile.data.data);
      toast.success("Profile updated");
    } catch (error) {
      toast.error("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setAuth(null, null);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="container">
        <h1 className="text-3xl font-bold mb-8">My Account</h1>

        <div className="grid md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="bg-secondary p-6 rounded-lg h-fit">
            <div className="mb-6">
              <p className="font-semibold text-primary">{user?.name}</p>
              <p className="text-sm text-gray-600">{user?.email}</p>
            </div>
            <nav className="space-y-2">
              <button
                onClick={() => setTab("orders")}
                className={`block w-full text-left px-4 py-2 rounded-lg transition ${
                  tab === "orders"
                    ? "bg-accent text-primary"
                    : "hover:bg-white"
                }`}
              >
                My Orders
              </button>
              <button
                onClick={() => setTab("profile")}
                className={`block w-full text-left px-4 py-2 rounded-lg transition ${
                  tab === "profile"
                    ? "bg-accent text-primary"
                    : "hover:bg-white"
                }`}
              >
                Profile Settings
              </button>
              <button
                onClick={handleLogout}
                className="block w-full text-left px-4 py-2 rounded-lg hover:bg-red-100 text-red-600"
              >
                Logout
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            {tab === "orders" && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Order History</h2>
                {loading ? (
                  <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
                  </div>
                ) : orders.length === 0 ? (
                  <p className="text-gray-600">No orders yet</p>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div
                        key={order._id}
                        className="bg-secondary p-6 rounded-lg"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="font-bold">Order #{order._id.slice(-8)}</p>
                            <p className="text-sm text-gray-600">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <span
                            className={`px-4 py-2 rounded-full text-sm font-semibold ${
                              order.status === "delivered"
                                ? "bg-green-100 text-green-800"
                                : order.status === "shipped"
                                ? "bg-blue-100 text-blue-800"
                                : order.status === "processing"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {order.status.charAt(0).toUpperCase() +
                              order.status.slice(1)}
                          </span>
                        </div>
                        <div className="mb-4">
                          {order.items.map((item, i) => (
                            <p key={i} className="text-sm text-gray-600">
                              {item.product.name} x {item.quantity}
                            </p>
                          ))}
                        </div>
                        <div className="flex justify-between items-center">
                          <p className="font-bold">
                            Total: ${order.totalPrice.toFixed(2)}
                          </p>
                          <button className="btn btn-outline text-sm">
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === "profile" && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Profile Settings</h2>
                <form
                  onSubmit={handleUpdateProfile}
                  className="max-w-md bg-secondary p-6 rounded-lg space-y-4"
                >
                  <div>
                    <label className="block font-semibold mb-2">Full Name</label>
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) =>
                        setProfileData({
                          ...profileData,
                          name: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-2">Phone</label>
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) =>
                        setProfileData({
                          ...profileData,
                          phone: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary w-full disabled:opacity-50"
                  >
                    {loading ? "Saving..." : "Save Changes"}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
