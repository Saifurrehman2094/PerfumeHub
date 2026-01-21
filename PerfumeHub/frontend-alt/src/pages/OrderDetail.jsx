import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { orderService } from '../services/orderService';
import { formatPrice, formatDate } from '../utils/helpers';

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrder();
  }, [id]);

  const loadOrder = async () => {
    try {
      const data = await orderService.getOrderById(id);
      setOrder(data.data.order);
    } catch (error) {
      console.error('Error loading order:', error);
    } finally {
      setLoading(false);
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

  if (!order) {
    return (
      <div className="min-h-screen p-8">
        <div className="card-dark p-12 text-center">
          <div className="text-red-500 text-2xl font-bold mb-4">ORDER NOT FOUND</div>
          <button onClick={() => navigate('/orders')} className="btn-primary">
            BACK TO ORDERS
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <button
        onClick={() => navigate('/orders')}
        className="text-primary-500 hover:text-primary-400 font-semibold mb-8 inline-block"
      >
        ← BACK TO ORDERS
      </button>

      <div className="flex items-center justify-between mb-8">
        <h1 className="text-5xl font-bold text-white tracking-widest">
          » ORDER {order.orderNumber}
        </h1>
        <span className={`px-4 py-2 text-sm font-semibold ${getStatusColor(order.status)}`}>
          {order.status}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Items */}
        <div className="lg:col-span-2">
          <div className="card-dark p-6 mb-6">
            <h3 className="text-xl font-bold text-white mb-4 tracking-wider">ORDER ITEMS</h3>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 border-b border-dark-800 pb-4 last:border-0">
                  <div className="w-20 h-20 bg-dark-800 border border-dark-700 overflow-hidden flex-shrink-0">
                    <img
                      src={item.product?.images[0]?.imageUrl || 'https://via.placeholder.com/80'}
                      alt={item.productName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-semibold">{item.productName}</div>
                    <div className="text-dark-400 text-xs font-mono">SKU: {item.productSku}</div>
                    <div className="text-dark-300 text-sm mt-1">
                      {formatPrice(item.price)} × {item.quantity}
                    </div>
                  </div>
                  <div className="text-primary-500 font-bold text-lg">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {order.notes && (
            <div className="card-dark p-6">
              <h3 className="text-xl font-bold text-white mb-4 tracking-wider">ORDER NOTES</h3>
              <p className="text-dark-300">{order.notes}</p>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div>
          <div className="card-dark p-6 mb-6">
            <h3 className="text-xl font-bold text-white mb-4 tracking-wider">SUMMARY</h3>
            <div className="space-y-2 mb-4 pb-4 border-b border-dark-800">
              <div className="flex justify-between text-dark-300 text-sm">
                <span>ORDER DATE</span>
                <span className="font-semibold">{formatDate(order.createdAt)}</span>
              </div>
              <div className="flex justify-between text-dark-300 text-sm">
                <span>PAYMENT</span>
                <span className="font-semibold">{order.paymentMethod.replace('_', ' ')}</span>
              </div>
              <div className="flex justify-between text-dark-300 text-sm">
                <span>STATUS</span>
                <span className="font-semibold">{order.paymentStatus}</span>
              </div>
            </div>
            <div className="flex justify-between text-white text-xl font-bold">
              <span>TOTAL</span>
              <span className="text-primary-500">{formatPrice(order.totalAmount)}</span>
            </div>
          </div>

          <div className="card-dark p-6">
            <h3 className="text-xl font-bold text-white mb-4 tracking-wider">SHIPPING TO</h3>
            <div className="text-dark-300 text-sm space-y-1">
              <div className="font-semibold text-white">{order.shippingFullName}</div>
              <div>{order.shippingAddress}</div>
              <div>{order.shippingCity} - {order.shippingPostalCode}</div>
              <div className="pt-2 font-mono">{order.shippingPhone}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
