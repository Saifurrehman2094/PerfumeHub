import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

const Sidebar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { getCartCount } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const customerLinks = [
    { path: '/', label: 'HOME', icon: '⌂' },
    { path: '/products', label: 'CATALOG', icon: '▦' },
    { path: '/cart', label: `CART (${getCartCount()})`, icon: '⊞' },
    { path: '/orders', label: 'ORDERS', icon: '◈' },
  ];

  const adminLinks = [
    { path: '/admin', label: 'DASHBOARD', icon: '◉' },
    { path: '/admin/products', label: 'PRODUCTS', icon: '▦' },
    { path: '/admin/orders', label: 'ORDERS', icon: '◈' },
    { path: '/admin/users', label: 'USERS', icon: '◑' },
  ];

  const links = isAdmin() ? adminLinks : customerLinks;

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-primary-600 text-white p-3 border-2 border-white"
      >
        {mobileOpen ? '✕' : '☰'}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-black border-r-4 border-primary-600 transition-transform duration-300 z-40 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b-4 border-primary-600">
            <Link to="/" className="text-2xl font-bold text-white tracking-widest">
              PERFUME
              <br />
              <span className="text-primary-600">HUB</span>
            </Link>
            {user && (
              <div className="mt-4 text-xs text-dark-400 uppercase tracking-wider">
                {user.role === 'ADMIN' ? '» ADMIN' : '» CUSTOMER'}
              </div>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 py-6 overflow-y-auto">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={
                  isActive(link.path) ? 'sidebar-link-active' : 'sidebar-link'
                }
                onClick={() => setMobileOpen(false)}
              >
                <span className="text-xl">{link.icon}</span>
                <span>{link.label}</span>
              </Link>
            ))}
          </nav>

          {/* User Section */}
          <div className="border-t-4 border-dark-800 p-6">
            {user ? (
              <>
                <div className="text-white font-semibold uppercase tracking-wide text-sm mb-1">
                  {user.name}
                </div>
                <div className="text-dark-400 text-xs mb-4 break-all">
                  {user.email}
                </div>
                <button onClick={handleLogout} className="btn-secondary w-full text-xs py-2">
                  LOGOUT
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-primary w-full block text-center mb-2 text-xs py-2">
                  LOGIN
                </Link>
                <Link to="/register" className="btn-secondary w-full block text-center text-xs py-2">
                  REGISTER
                </Link>
              </>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-75 z-30"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
