import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeItem, loading } = useCart();

  const handleQuantityChange = async (itemId, change) => {
    const item = cart.items.find((i) => i.id === itemId);
    if (!item) return;
    const newQuantity = item.quantity + change;
    if (newQuantity < 1 || newQuantity > item.product.stock) return;
    await updateQuantity(itemId, newQuantity);
  };

  const handleRemove = async (itemId) => {
    if (window.confirm('REMOVE THIS ITEM?')) {
      await removeItem(itemId);
    }
  };

  const calculateTotal = () => {
    if (!cart?.items) return 0;
    return cart.items.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  };

  if (!cart?.items || cart.items.length === 0) {
    return (
      <div className="min-h-screen p-8">
        <h1 className="text-5xl font-bold text-white mb-8 tracking-widest border-l-4 border-primary-600 pl-4">
          » CART
        </h1>
        <div className="card-dark p-12 text-center">
          <div className="text-dark-400 text-xl mb-6">YOUR CART IS EMPTY</div>
          <button onClick={() => navigate('/products')} className="btn-primary">
            START SHOPPING →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-5xl font-bold text-white mb-8 tracking-widest border-l-4 border-primary-600 pl-4">
        » CART ({cart.items.length})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="card-dark overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-dark-700">
                  <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Product</th>
                  <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Price</th>
                  <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Qty</th>
                  <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Total</th>
                  <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Action</th>
                </tr>
              </thead>
              <tbody>
                {cart.items.map((item) => (
                  <tr key={item.id} className="border-b border-dark-800">
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-dark-800 border border-dark-700 overflow-hidden flex-shrink-0">
                          <img
                            src={item.product.images[0]?.imageUrl || 'https://via.placeholder.com/64'}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <div className="text-white font-semibold">{item.product.name}</div>
                          <div className="text-dark-400 text-xs">{item.product.brand.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-primary-500 font-semibold">
                      {formatPrice(item.price)}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center border-2 border-dark-700 w-fit">
                        <button
                          onClick={() => handleQuantityChange(item.id, -1)}
                          disabled={loading}
                          className="px-3 py-1 text-white hover:bg-dark-800"
                        >
                          -
                        </button>
                        <div className="px-4 py-1 text-white font-bold border-x-2 border-dark-700">
                          {item.quantity}
                        </div>
                        <button
                          onClick={() => handleQuantityChange(item.id, 1)}
                          disabled={loading}
                          className="px-3 py-1 text-white hover:bg-dark-800"
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="p-4 text-white font-bold">
                      {formatPrice(item.price * item.quantity)}
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => handleRemove(item.id)}
                        className="text-red-500 hover:text-red-400 font-semibold"
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cart Summary */}
        <div>
          <div className="card-dark p-6">
            <h3 className="text-2xl font-bold text-white mb-6 tracking-wider">
              » SUMMARY
            </h3>
            <div className="space-y-4 mb-6 pb-6 border-b-2 border-dark-800">
              <div className="flex justify-between text-dark-300">
                <span>SUBTOTAL</span>
                <span className="font-semibold">{formatPrice(calculateTotal())}</span>
              </div>
              <div className="flex justify-between text-dark-300">
                <span>SHIPPING</span>
                <span className="font-semibold">
                  {calculateTotal() >= 5000 ? 'FREE' : formatPrice(200)}
                </span>
              </div>
            </div>
            <div className="flex justify-between text-white text-2xl font-bold mb-6">
              <span>TOTAL</span>
              <span className="text-primary-500">
                {formatPrice(calculateTotal() + (calculateTotal() >= 5000 ? 0 : 200))}
              </span>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              className="btn-primary w-full"
            >
              PROCEED TO CHECKOUT →
            </button>
            <button
              onClick={() => navigate('/products')}
              className="btn-secondary w-full mt-4"
            >
              CONTINUE SHOPPING
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
