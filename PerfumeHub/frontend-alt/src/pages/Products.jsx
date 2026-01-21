import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../services/productService';
import { formatPrice } from '../utils/helpers';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    brandId: '',
    categoryId: '',
    gender: '',
  });

  useEffect(() => {
    loadData();
  }, [filters]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [productsData, brandsData, categoriesData] = await Promise.all([
        productService.getAllProducts(filters),
        productService.getBrands(),
        productService.getCategories(),
      ]);
      setProducts(productsData.data.products);
      setBrands(brandsData.data.brands);
      setCategories(categoriesData.data.categories);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const clearFilters = () => {
    setFilters({ search: '', brandId: '', categoryId: '', gender: '' });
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
        » PRODUCT CATALOG
      </h1>

      {/* Filters */}
      <div className="card-dark p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <input
            type="text"
            name="search"
            value={filters.search}
            onChange={handleFilterChange}
            placeholder="SEARCH PRODUCTS..."
            className="input-field"
          />
          <select
            name="brandId"
            value={filters.brandId}
            onChange={handleFilterChange}
            className="input-field"
          >
            <option value="">ALL BRANDS</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
          <select
            name="categoryId"
            value={filters.categoryId}
            onChange={handleFilterChange}
            className="input-field"
          >
            <option value="">ALL CATEGORIES</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <select
            name="gender"
            value={filters.gender}
            onChange={handleFilterChange}
            className="input-field"
          >
            <option value="">ALL GENDERS</option>
            <option value="MEN">MEN</option>
            <option value="WOMEN">WOMEN</option>
            <option value="UNISEX">UNISEX</option>
          </select>
        </div>
        <button onClick={clearFilters} className="btn-outline">
          RESET FILTERS
        </button>
      </div>

      {/* Products Table */}
      <div className="card-dark overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-dark-700">
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs font-semibold">
                  Image
                </th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs font-semibold">
                  Product
                </th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs font-semibold">
                  Brand
                </th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs font-semibold">
                  Category
                </th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs font-semibold">
                  Price
                </th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs font-semibold">
                  Stock
                </th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs font-semibold">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center p-12 text-dark-400">
                    NO PRODUCTS FOUND
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-dark-800 hover:bg-dark-800 transition-colors"
                  >
                    <td className="p-4">
                      <div className="w-16 h-16 bg-dark-800 border border-dark-700 overflow-hidden">
                        <img
                          src={product.images[0]?.imageUrl || 'https://via.placeholder.com/64'}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-white font-semibold">{product.name}</div>
                      <div className="text-dark-400 text-xs mt-1">{product.gender}</div>
                    </td>
                    <td className="p-4 text-dark-300">{product.brand.name}</td>
                    <td className="p-4 text-dark-300">{product.category.name}</td>
                    <td className="p-4 text-primary-500 font-bold">
                      {formatPrice(product.price)}
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2 py-1 text-xs font-semibold ${
                          product.stock > 10
                            ? 'bg-green-900 text-green-300'
                            : product.stock > 0
                            ? 'bg-yellow-900 text-yellow-300'
                            : 'bg-red-900 text-red-300'
                        }`}
                      >
                        {product.stock} UNITS
                      </span>
                    </td>
                    <td className="p-4">
                      <Link
                        to={`/products/${product.slug}`}
                        className="text-primary-500 hover:text-primary-400 font-semibold uppercase tracking-wider text-sm"
                      >
                        VIEW →
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Products;
