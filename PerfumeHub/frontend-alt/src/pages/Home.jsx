import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { productService } from '../services/productService';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/helpers';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && isAdmin()) {
      navigate('/admin');
    } else {
      loadFeaturedProducts();
    }
  }, [user]);

  const loadFeaturedProducts = async () => {
    try {
      const data = await productService.getFeaturedProducts(8);
      setProducts(data.data.products);
    } catch (error) {
      console.error('Error fetching featured products:', error);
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
      {/* Hero Section */}
      <div className="border-4 border-primary-600 p-12 mb-12 bg-gradient-to-r from-primary-900 to-black">
        <h1 className="text-6xl font-bold text-white mb-4 tracking-widest">
          PERFUME HUB
        </h1>
        <p className="text-2xl text-primary-200 mb-8 font-mono">
          {'>'} PREMIUM FRAGRANCES FOR THE BOLD
        </p>
        <Link to="/products" className="btn-primary text-lg">
          EXPLORE CATALOG →
        </Link>
      </div>

      {/* Featured Products */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-white mb-6 tracking-widest border-l-4 border-primary-600 pl-4">
          » FEATURED COLLECTION
        </h2>

        {products.length === 0 ? (
          <div className="text-dark-400 text-center py-12 border-2 border-dark-800">
            NO FEATURED PRODUCTS AVAILABLE
          </div>
        ) : (
          <div className="space-y-4">
            {products.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.slug}`}
                className="block card-dark p-6 group"
              >
                <div className="flex items-center gap-6">
                  <div className="w-32 h-32 bg-dark-800 border-2 border-dark-700 overflow-hidden flex-shrink-0">
                    <img
                      src={product.images[0]?.imageUrl || 'https://via.placeholder.com/128'}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-500 transition-colors">
                      {product.name}
                    </h3>
                    <div className="text-dark-400 text-sm mb-2 uppercase tracking-wide">
                      {product.brand.name} | {product.category.name}
                    </div>
                    <div className="text-primary-500 font-bold text-2xl">
                      {formatPrice(product.price)}
                    </div>
                  </div>
                  <div className="text-primary-600 text-2xl">→</div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="border-4 border-white p-12 text-center">
        <h3 className="text-4xl font-bold text-white mb-4 tracking-widest">
          DISCOVER MORE
        </h3>
        <p className="text-dark-300 mb-6 text-lg font-mono">
          Browse our complete collection of premium fragrances
        </p>
        <Link to="/products" className="btn-secondary text-lg">
          VIEW ALL PRODUCTS →
        </Link>
      </div>
    </div>
  );
};

export default Home;
