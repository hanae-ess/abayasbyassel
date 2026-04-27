import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../context/store";
import { getOrderStats, getUserStats, getAllOrders, getAllUsers } from "../services/api";
import toast from "react-hot-toast";
import Inventory2 from "@mui/icons-material/Inventory2";
import People from "@mui/icons-material/People";
import ShoppingCart from "@mui/icons-material/ShoppingCart";
import AttachMoney from "@mui/icons-material/AttachMoney";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const user = useStore((state) => state.user);
  const [tab, setTab] = useState("dashboard");
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    orders: {},
    users: {},
  });
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!user?.isAdmin) {
      navigate("/");
      return;
    }
    loadStats();
  }, [user, navigate]);

  const loadStats = async () => {
    try {
      setLoading(true);
      const [orderRes, userRes] = await Promise.all([
        getOrderStats(),
        getUserStats(),
      ]);
      setStats({
        orders: orderRes.data.data,
        users: userRes.data.data,
      });
    } catch (error) {
      toast.error("Failed to load statistics");
    } finally {
      setLoading(false);
    }
  };

  const loadOrders = async () => {
    try {
      setLoading(true);
      const response = await getAllOrders();
      setOrders(response.data.data);
    } catch (error) {
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await getAllUsers();
      setUsers(response.data.data);
    } catch (error) {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (tab === "orders") loadOrders();
    if (tab === "users") loadUsers();
  }, [tab]);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-primary text-white p-6 mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-gray-300">Manage your store</p>
      </div>

      <div className="container">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-300">
          <button
            onClick={() => setTab("dashboard")}
            className={`px-6 py-3 font-semibold transition ${
              tab === "dashboard"
                ? "text-accent border-b-2 border-accent"
                : "text-gray-600 hover:text-primary"
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setTab("orders")}
            className={`px-6 py-3 font-semibold transition ${
              tab === "orders"
                ? "text-accent border-b-2 border-accent"
                : "text-gray-600 hover:text-primary"
            }`}
          >
            Orders
          </button>
          <button
            onClick={() => setTab("users")}
            className={`px-6 py-3 font-semibold transition ${
              tab === "users"
                ? "text-accent border-b-2 border-accent"
                : "text-gray-600 hover:text-primary"
            }`}
          >
            Users
          </button>
          <button
            onClick={() => setTab("products")}
            className={`px-6 py-3 font-semibold transition ${
              tab === "products"
                ? "text-accent border-b-2 border-accent"
                : "text-gray-600 hover:text-primary"
            }`}
          >
            Products
          </button>
        </div>

        {/* Dashboard */}
        {tab === "dashboard" && (
          <div>
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 font-semibold">Total Orders</p>
                    <p className="text-3xl font-bold">
                      {stats.orders?.totalOrders || 0}
                    </p>
                  </div>
                  <ShoppingCart className="text-4xl text-accent opacity-50" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 font-semibold">Total Revenue</p>
                    <p className="text-3xl font-bold">
                      ${(stats.orders?.totalRevenue || 0).toFixed(2)}
                    </p>
                  </div>
                  <AttachMoney className="text-4xl text-accent opacity-50" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 font-semibold">Total Users</p>
                    <p className="text-3xl font-bold">
                      {stats.users?.totalUsers || 0}
                    </p>
                  </div>
                  <People className="text-4xl text-accent opacity-50" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 font-semibold">Admins</p>
                    <p className="text-3xl font-bold">
                      {stats.users?.adminUsers || 0}
                    </p>
                  </div>
                  <Inventory2 className="text-4xl text-accent opacity-50" />
                </div>
              </div>
            </div>

            {/* Order Status Chart */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-bold mb-4">Orders by Status</h3>
              <div className="space-y-3">
                {stats.orders?.ordersByStatus?.map((item) => (
                  <div key={item._id} className="flex items-center gap-4">
                    <span className="w-24 capitalize font-semibold">
                      {item._id}
                    </span>
                    <div className="flex-1 bg-gray-200 rounded-full h-8">
                      <div
                        className="bg-accent h-full rounded-full flex items-center justify-center text-white font-bold"
                        style={{
                          width: `${
                            (item.count /
                              (stats.orders?.totalOrders || 1)) *
                            100
                          }%`,
                        }}
                      >
                        {item.count}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Orders Table */}
        {tab === "orders" && (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold">Order ID</th>
                  <th className="px-6 py-3 text-left font-semibold">Customer</th>
                  <th className="px-6 py-3 text-left font-semibold">Total</th>
                  <th className="px-6 py-3 text-left font-semibold">Status</th>
                  <th className="px-6 py-3 text-left font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center">
                      <div className="flex justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
                      </div>
                    </td>
                  </tr>
                ) : orders.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-gray-600">
                      No orders
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order._id} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-4 font-mono text-sm">
                        {order._id.slice(-8)}
                      </td>
                      <td className="px-6 py-4">{order.user?.name}</td>
                      <td className="px-6 py-4 font-bold">
                        ${order.totalPrice.toFixed(2)}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            order.status === "delivered"
                              ? "bg-green-100 text-green-800"
                              : order.status === "shipped"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Users Table */}
        {tab === "users" && (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold">Name</th>
                  <th className="px-6 py-3 text-left font-semibold">Email</th>
                  <th className="px-6 py-3 text-left font-semibold">Phone</th>
                  <th className="px-6 py-3 text-left font-semibold">Role</th>
                  <th className="px-6 py-3 text-left font-semibold">Joined</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center">
                      <div className="flex justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
                      </div>
                    </td>
                  </tr>
                ) : users.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-gray-600">
                      No users
                    </td>
                  </tr>
                ) : (
                  users.map((u) => (
                    <tr key={u._id} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-4 font-semibold">{u.name}</td>
                      <td className="px-6 py-4 text-sm">{u.email}</td>
                      <td className="px-6 py-4 text-sm">{u.phone}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            u.isAdmin
                              ? "bg-accent text-primary"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {u.isAdmin ? "Admin" : "User"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Products placeholder */}
        {tab === "products" && (
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <p className="text-gray-600">Products management coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
