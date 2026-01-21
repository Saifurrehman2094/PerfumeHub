import { useState, useEffect } from 'react';
import { adminService } from '../services/adminService';
import { productService } from '../services/productService';
import { formatPrice } from '../utils/helpers';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    price: '',
    sku: '',
    brandId: '',
    categoryId: '',
    stock: '',
    gender: 'UNISEX',
    isFeatured: false,
    imageUrl: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [productsData, brandsData, categoriesData] = await Promise.all([
        adminService.getAllProducts(),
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

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await adminService.updateProduct(editingProduct.id, formData);
      } else {
        await adminService.createProduct(formData);
      }
      setShowModal(false);
      loadData();
    } catch (error) {
      alert('OPERATION FAILED');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('DELETE THIS PRODUCT?')) {
      try {
        await adminService.deleteProduct(id);
        loadData();
      } catch (error) {
        alert('DELETE FAILED');
      }
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      await adminService.toggleProductStatus(id);
      loadData();
    } catch (error) {
      alert('STATUS TOGGLE FAILED');
    }
  };

  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        slug: product.slug,
        description: product.description || '',
        price: product.price,
        sku: product.sku,
        brandId: product.brandId,
        categoryId: product.categoryId,
        stock: product.stock,
        gender: product.gender,
        isFeatured: product.isFeatured,
        imageUrl: product.images?.[0]?.imageUrl || '',
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        slug: '',
        description: '',
        price: '',
        sku: '',
        brandId: '',
        categoryId: '',
        stock: '',
        gender: 'UNISEX',
        isFeatured: false,
        imageUrl: '',
      });
    }
    setShowModal(true);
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
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-5xl font-bold text-white tracking-widest border-l-4 border-primary-600 pl-4">
          » PRODUCTS ({products.length})
        </h1>
        <button onClick={() => openModal()} className="btn-primary">
          + ADD PRODUCT
        </button>
      </div>

      <div className="card-dark overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-dark-700">
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Image</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Product</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Brand</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Price</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Stock</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Status</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-dark-800 hover:bg-dark-800">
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
                    <div className="text-dark-400 text-xs font-mono">SKU: {product.sku}</div>
                  </td>
                  <td className="p-4 text-dark-300">{product.brand.name}</td>
                  <td className="p-4 text-primary-500 font-bold">{formatPrice(product.price)}</td>
                  <td className="p-4 text-white">{product.stock}</td>
                  <td className="p-4">
                    <button
                      onClick={() => handleToggleStatus(product.id)}
                      className={`px-3 py-1 text-xs font-semibold ${
                        product.isActive
                          ? 'bg-green-900 text-green-300'
                          : 'bg-red-900 text-red-300'
                      }`}
                    >
                      {product.isActive ? 'ACTIVE' : 'INACTIVE'}
                    </button>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openModal(product)}
                        className="text-blue-500 hover:text-blue-400 font-semibold text-sm"
                      >
                        EDIT
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="text-red-500 hover:text-red-400 font-semibold text-sm"
                      >
                        DELETE
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <div className="card-dark p-8 max-w-2xl w-full max-h-screen overflow-y-auto">
            <h2 className="text-3xl font-bold text-white mb-6 tracking-wider">
              {editingProduct ? '» EDIT PRODUCT' : '» NEW PRODUCT'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white text-xs font-semibold mb-2 uppercase">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-white text-xs font-semibold mb-2 uppercase">Slug</label>
                  <input
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    required
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-white text-xs font-semibold mb-2 uppercase">Price</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-white text-xs font-semibold mb-2 uppercase">SKU</label>
                  <input
                    type="text"
                    name="sku"
                    value={formData.sku}
                    onChange={handleChange}
                    required
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-white text-xs font-semibold mb-2 uppercase">Brand</label>
                  <select name="brandId" value={formData.brandId} onChange={handleChange} required className="input-field">
                    <option value="">Select Brand</option>
                    {brands.map((b) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-white text-xs font-semibold mb-2 uppercase">Category</label>
                  <select name="categoryId" value={formData.categoryId} onChange={handleChange} required className="input-field">
                    <option value="">Select Category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-white text-xs font-semibold mb-2 uppercase">Stock</label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    required
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-white text-xs font-semibold mb-2 uppercase">Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleChange} className="input-field">
                    <option value="MEN">MEN</option>
                    <option value="WOMEN">WOMEN</option>
                    <option value="UNISEX">UNISEX</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-white text-xs font-semibold mb-2 uppercase">Image URL</label>
                <input
                  type="url"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-white text-xs font-semibold mb-2 uppercase">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  className="input-field"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="isFeatured"
                  checked={formData.isFeatured}
                  onChange={handleChange}
                  className="w-5 h-5"
                />
                <label className="text-white font-semibold uppercase text-sm">Featured Product</label>
              </div>
              <div className="flex gap-4">
                <button type="submit" className="btn-primary flex-1">
                  {editingProduct ? 'UPDATE' : 'CREATE'}
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">
                  CANCEL
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
