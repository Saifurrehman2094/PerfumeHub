import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { orderService } from '../services/orderService';
import { formatPrice } from '../utils/helpers';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!cart?.items || cart.items.length === 0) {
      navigate('/cart');
    }
  }, [cart, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'REQUIRED';
    if (!formData.phone.trim()) newErrors.phone = 'REQUIRED';
    if (!formData.address.trim()) newErrors.address = 'REQUIRED';
    if (!formData.city.trim()) newErrors.city = 'REQUIRED';
    if (!formData.postalCode.trim()) newErrors.postalCode = 'REQUIRED';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateTotal = () => {
    if (!cart?.items) return 0;
    const subtotal = cart.items.reduce((total, item) => total + item.price * item.quantity, 0);
    return subtotal + (subtotal >= 5000 ? 0 : 200);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const response = await orderService.createOrder({
        shippingFullName: formData.fullName,
        shippingPhone: formData.phone,
        shippingAddress: formData.address,
        shippingCity: formData.city,
        shippingPostalCode: formData.postalCode,
        notes: formData.notes || undefined,
      });
      setSuccess(true);
      clearCart();
      setTimeout(() => {
        navigate(`/orders/${response.data.order.id}`);
      }, 2000);
    } catch (error) {
      alert('FAILED TO PLACE ORDER');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <div className="card-dark p-12 text-center max-w-md">
          <div className="text-green-500 text-5xl mb-4">✓</div>
          <h2 className="text-3xl font-bold text-white mb-4">ORDER PLACED</h2>
          <p className="text-dark-300">Redirecting to order details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-5xl font-bold text-white mb-8 tracking-widest border-l-4 border-primary-600 pl-4">
        » CHECKOUT
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Shipping Form */}
        <div className="lg:col-span-2">
          <div className="card-dark p-8">
            <h3 className="text-2xl font-bold text-white mb-6 tracking-wider">
              SHIPPING INFORMATION
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white text-sm font-semibold mb-2 uppercase tracking-wider">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="input-field"
                />
                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white text-sm font-semibold mb-2 uppercase tracking-wider">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-field"
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-white text-sm font-semibold mb-2 uppercase tracking-wider">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className="input-field"
                  />
                  {errors.postalCode && <p className="text-red-500 text-xs mt-1">{errors.postalCode}</p>}
                </div>
              </div>

              <div>
                <label className="block text-white text-sm font-semibold mb-2 uppercase tracking-wider">
                  Address *
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="3"
                  className="input-field"
                />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
              </div>

              <div>
                <label className="block text-white text-sm font-semibold mb-2 uppercase tracking-wider">
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="input-field"
                />
                {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
              </div>

              <div>
                <label className="block text-white text-sm font-semibold mb-2 uppercase tracking-wider">
                  Order Notes (Optional)
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="3"
                  className="input-field"
                  placeholder="Any special instructions..."
                />
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? 'PROCESSING...' : 'PLACE ORDER →'}
              </button>
            </form>
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <div className="card-dark p-6 sticky top-8">
            <h3 className="text-2xl font-bold text-white mb-6 tracking-wider">
              » ORDER SUMMARY
            </h3>
            <div className="space-y-4 mb-6">
              {cart?.items.map((item) => (
                <div key={item.id} className="flex justify-between text-dark-300 text-sm">
                  <span>{item.product.name} × {item.quantity}</span>
                  <span className="font-semibold">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="border-t-2 border-dark-800 pt-4 space-y-2">
              <div className="flex justify-between text-dark-300">
                <span>SHIPPING</span>
                <span>{calculateTotal() - cart?.items.reduce((t, i) => t + i.price * i.quantity, 0) === 0 ? 'FREE' : formatPrice(200)}</span>
              </div>
              <div className="flex justify-between text-white text-xl font-bold">
                <span>TOTAL</span>
                <span className="text-primary-500">{formatPrice(calculateTotal())}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
