import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../services/adminService';
import { formatPrice } from '../utils/helpers';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await adminService.getDashboardStats();
      setStats(data.data);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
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
        » ADMIN DASHBOARD
      </h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card-dark p-6 border-l-4 border-primary-600">
          <div className="text-dark-400 text-xs uppercase tracking-wider mb-2">Total Revenue</div>
          <div className="text-3xl font-bold text-primary-500">{formatPrice(stats?.revenue || 0)}</div>
        </div>
        <div className="card-dark p-6 border-l-4 border-blue-600">
          <div className="text-dark-400 text-xs uppercase tracking-wider mb-2">Total Orders</div>
          <div className="text-3xl font-bold text-white">{stats?.totalOrders || 0}</div>
        </div>
        <div className="card-dark p-6 border-l-4 border-green-600">
          <div className="text-dark-400 text-xs uppercase tracking-wider mb-2">Total Products</div>
          <div className="text-3xl font-bold text-white">{stats?.totalProducts || 0}</div>
        </div>
        <div className="card-dark p-6 border-l-4 border-purple-600">
          <div className="text-dark-400 text-xs uppercase tracking-wider mb-2">Total Customers</div>
          <div className="text-3xl font-bold text-white">{stats?.totalCustomers || 0}</div>
        </div>
      </div>

      {/* Order Status Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="card-dark p-6">
          <h3 className="text-2xl font-bold text-white mb-6 tracking-wider">» ORDER STATUS</h3>
          <div className="space-y-3">
            {stats?.ordersByStatus?.map((item) => (
              <div key={item.status} className="flex justify-between items-center border-b border-dark-800 pb-3">
                <span className="text-dark-300 uppercase text-sm font-semibold">{item.status}</span>
                <span className="text-white font-bold text-lg">{item._count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card-dark p-6">
          <h3 className="text-2xl font-bold text-white mb-6 tracking-wider">» TOP BRANDS</h3>
          <div className="space-y-3">
            {stats?.topBrands?.map((brand) => (
              <div key={brand.id} className="flex justify-between items-center border-b border-dark-800 pb-3">
                <span className="text-dark-300 font-semibold">{brand.name}</span>
                <span className="text-primary-500 font-bold">{brand._count.products} products</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="card-dark p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-white tracking-wider">» RECENT ORDERS</h3>
          <Link to="/admin/orders" className="text-primary-500 hover:text-primary-400 font-semibold text-sm uppercase tracking-wider">
            VIEW ALL →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-dark-700">
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Order #</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Customer</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Total</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Status</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Action</th>
              </tr>
            </thead>
            <tbody>
              {stats?.recentOrders?.map((order) => (
                <tr key={order.id} className="border-b border-dark-800 hover:bg-dark-800 transition-colors">
                  <td className="p-4 text-white font-mono font-semibold">{order.orderNumber}</td>
                  <td className="p-4 text-dark-300">{order.user.name}</td>
                  <td className="p-4 text-primary-500 font-bold">{formatPrice(order.totalAmount)}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 text-xs font-semibold ${
                      order.status === 'DELIVERED' ? 'bg-green-900 text-green-300' :
                      order.status === 'CANCELLED' ? 'bg-red-900 text-red-300' :
                      'bg-yellow-900 text-yellow-300'
                    }`}>
                      {order.status}
                    </span>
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

export default AdminDashboard;
