import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const user = useSelector((state) => state.auth.user);
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const location = useLocation();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    setIsMobileMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full px-6 py-4">
      <nav className="max-w-7xl mx-auto px-6 py-3 glass-card rounded-2xl flex justify-between items-center transition-premium hover:shadow-xl relative">
        <Link to="/" className="group flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="w-10 h-10 bg-gradient-to-br from-brand-blue-primary to-brand-green-primary rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-premium">
            <span className="text-white font-black text-xl">E</span>
          </div>
          <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-brand-blue-primary to-brand-green-primary bg-clip-text text-transparent">
            ELOOM
          </span>
        </Link>

        <div className="hidden lg:flex items-center space-x-8">
          <div className="flex items-center space-x-6 text-sm font-semibold text-slate-500">
            <Link to="/" className={`transition-premium hover:text-brand-blue-primary ${isActive('/') ? 'text-brand-blue-primary' : ''}`}>Shop</Link>
            <Link to="/categories" className={`transition-premium hover:text-brand-blue-primary ${isActive('/categories') ? 'text-brand-blue-primary' : ''}`}>Collections</Link>
            {user && <Link to="/orders" className={`transition-premium hover:text-brand-blue-primary ${isActive('/orders') ? 'text-brand-blue-primary' : ''}`}>My Orders</Link>}
          </div>
          <div className="h-6 w-[1px] bg-slate-200"></div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative group/cart">
            <Link to="/cart" className="relative p-2 text-slate-600 hover:text-brand-blue-primary transition-premium group">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartItems.length > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-brand-blue-primary text-white text-[10px] font-black rounded-full flex items-center justify-center translate-x-0.5 -translate-y-0.5 shadow-lg ring-2 ring-white">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </Link>
          </div>

          <div className="hidden md:block">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm font-bold text-slate-800">{user.name || user.email.split('@')[0]}</span>
                <button onClick={handleLogout} className="px-5 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-premium shadow-lg">Logout</button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link to="/login" className="px-5 py-2 text-sm font-bold text-slate-600 hover:text-brand-blue-primary">Sign In</Link>
                <Link to="/register" className="px-5 py-2 bg-brand-blue-primary text-white text-sm font-bold rounded-xl shadow-lg shadow-brand-blue-primary/20">Sign Up</Link>
              </div>
            )}
          </div>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-brand-blue-primary transition-premium"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 right-0 glass-card bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border-none animate-slide-down z-50">
            <div className="flex flex-col space-y-4">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className={`text-lg font-bold p-3 rounded-xl transition-premium ${isActive('/') ? 'bg-slate-100 text-brand-blue-primary' : 'text-slate-600'}`}>Shop</Link>
              <Link to="/categories" onClick={() => setIsMobileMenuOpen(false)} className={`text-lg font-bold p-3 rounded-xl transition-premium ${isActive('/categories') ? 'bg-slate-100 text-brand-blue-primary' : 'text-slate-600'}`}>Collections</Link>
              {user && <Link to="/orders" onClick={() => setIsMobileMenuOpen(false)} className={`text-lg font-bold p-3 rounded-xl transition-premium ${isActive('/orders') ? 'bg-slate-100 text-brand-blue-primary' : 'text-slate-600'}`}>My Orders</Link>}
              <div className="h-[1px] bg-slate-100 my-2"></div>
              {user ? (
                <>
                  <div className="p-3">
                    <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Signed in as</p>
                    <p className="font-bold text-slate-900">{user.email}</p>
                  </div>
                  <button onClick={handleLogout} className="w-full py-4 bg-slate-900 text-white font-black uppercase tracking-widest text-xs rounded-xl shadow-lg">Logout</button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="py-4 bg-slate-100 text-slate-900 font-black uppercase tracking-widest text-[10px] rounded-xl text-center">Sign In</Link>
                  <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="py-4 bg-brand-blue-primary text-white font-black uppercase tracking-widest text-[10px] rounded-xl text-center shadow-lg shadow-brand-blue-primary/20">Sign Up</Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;