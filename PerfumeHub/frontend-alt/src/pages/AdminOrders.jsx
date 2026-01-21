import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../services/adminService';
import { formatPrice, formatDate } from '../utils/helpers';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const data = await adminService.getAllOrders();
      setOrders(data.data.orders);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      await adminService.updateOrderStatus(orderId, status);
      loadOrders();
    } catch (error) {
      alert('STATUS UPDATE FAILED');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING: 'bg-yellow-900 text-yellow-300',
      CONFIRMED: 'bg-blue-900 text-blue-300',
      PROCESSING: 'bg-purple-900 text-purple-300',
      SHIPPED: 'bg-indigo-900 text-indigo-300',
      DELIVERED: 'bg-green-900 text-green-300',
      CANCELLED: 'bg-red-900 text-red-300',
    };
    return colors[status] || 'bg-dark-800 text-dark-300';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-white text-2xl font-mono animate-pulse">LOADING...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-5xl font-bold text-white mb-8 tracking-widest border-l-4 border-primary-600 pl-4">
        » ALL ORDERS ({orders.length})
      </h1>

      <div className="card-dark overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-dark-700">
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Order #</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Customer</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Date</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Total</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Payment</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Status</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-dark-800 hover:bg-dark-800">
                  <td className="p-4 text-white font-mono font-semibold">{order.orderNumber}</td>
                  <td className="p-4">
                    <div className="text-white font-semibold">{order.user.name}</div>
                    <div className="text-dark-400 text-xs">{order.user.email}</div>
                  </td>
                  <td className="p-4 text-dark-300">{formatDate(order.createdAt)}</td>
                  <td className="p-4 text-primary-500 font-bold">{formatPrice(order.totalAmount)}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-xs font-semibold ${
                      order.paymentStatus === 'PAID' ? 'bg-green-900 text-green-300' : 'bg-yellow-900 text-yellow-300'
                    }`}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="p-4">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className={`px-3 py-1 text-xs font-semibold ${getStatusColor(order.status)} border-0 cursor-pointer`}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="CONFIRMED">CONFIRMED</option>
                      <option value="PROCESSING">PROCESSING</option>
                      <option value="SHIPPED">SHIPPED</option>
                      <option value="DELIVERED">DELIVERED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <Link
                      to={`/admin/orders/${order.id}`}
                      className="text-primary-500 hover:text-primary-400 font-semibold uppercase tracking-wider text-sm"
                    >
                      VIEW →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;
