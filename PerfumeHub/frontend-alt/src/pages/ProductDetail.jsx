import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productService } from '../services/productService';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    loadProduct();
  }, [slug]);

  const loadProduct = async () => {
    try {
      const data = await productService.getProductBySlug(slug);
      setProduct(data.data.product);
    } catch (error) {
      console.error('Error loading product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setAdding(true);
    try {
      await addToCart(product.id, quantity);
      alert('PRODUCT ADDED TO CART');
    } catch (error) {
      alert('FAILED TO ADD TO CART');
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-white text-2xl font-mono animate-pulse">LOADING...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen p-8">
        <div className="card-dark p-12 text-center">
          <div className="text-red-500 text-2xl font-bold mb-4">PRODUCT NOT FOUND</div>
          <Link to="/products" className="btn-primary">
            BACK TO CATALOG
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <Link to="/products" className="text-primary-500 hover:text-primary-400 font-semibold mb-8 inline-block">
        ← BACK TO CATALOG
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image */}
        <div className="card-dark p-8">
          <div className="w-full aspect-square bg-dark-800 border-2 border-dark-700 overflow-hidden">
            <img
              src={product.images[0]?.imageUrl || 'https://via.placeholder.com/500'}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Details */}
        <div className="card-dark p-8">
          <h1 className="text-4xl font-bold text-white mb-4 tracking-wide">
            {product.name}
          </h1>
          
          <div className="flex gap-4 mb-6">
            <span className="bg-primary-600 text-white px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              {product.brand.name}
            </span>
            <span className="bg-dark-700 text-white px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              {product.category.name}
            </span>
            <span className="bg-dark-700 text-white px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              {product.gender}
            </span>
          </div>

          <div className="text-primary-500 text-5xl font-bold mb-6">
            {formatPrice(product.price)}
          </div>

          <div className="mb-6 pb-6 border-b-2 border-dark-800">
            <div className="text-dark-400 text-sm uppercase tracking-wider mb-2">
              DESCRIPTION
            </div>
            <p className="text-dark-200 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b-2 border-dark-800">
            <div>
              <div className="text-dark-400 text-xs uppercase tracking-wider mb-1">
                Volume
              </div>
              <div className="text-white font-semibold">{product.volume || 'N/A'} ML</div>
            </div>
            <div>
              <div className="text-dark-400 text-xs uppercase tracking-wider mb-1">
                Type
              </div>
              <div className="text-white font-semibold">{product.fragranceType || 'N/A'}</div>
            </div>
            <div>
              <div className="text-dark-400 text-xs uppercase tracking-wider mb-1">
                Stock
              </div>
              <div className={`font-semibold ${product.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
                {product.stock} UNITS
              </div>
            </div>
            <div>
              <div className="text-dark-400 text-xs uppercase tracking-wider mb-1">
                SKU
              </div>
              <div className="text-white font-semibold font-mono">{product.sku}</div>
            </div>
          </div>

          {/* Add to Cart */}
          <div className="flex gap-4 items-center">
            <div className="flex items-center border-2 border-dark-700">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 text-white hover:bg-dark-800 transition-colors"
              >
                -
              </button>
              <div className="px-6 py-2 text-white font-bold border-x-2 border-dark-700">
                {quantity}
              </div>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="px-4 py-2 text-white hover:bg-dark-800 transition-colors"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={adding || product.stock === 0}
              className="btn-primary flex-1"
            >
              {adding ? 'ADDING...' : product.stock === 0 ? 'OUT OF STOCK' : 'ADD TO CART'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
