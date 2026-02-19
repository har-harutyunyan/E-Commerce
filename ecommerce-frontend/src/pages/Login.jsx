import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../features/auth/authSlice';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { loading, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const message = location.state?.message;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(login({ email, password }));
    if (!res.error) navigate('/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 animate-fade-in">
      <div className="max-w-md w-full space-y-8 glass-card rounded-[2.5rem] p-10 md:p-12 hover:shadow-2xl transition-premium backdrop-blur-2xl">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-brand-blue-primary to-brand-green-primary rounded-2xl shadow-lg mb-4">
             <span className="text-white font-black text-2xl">E</span>
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Welcome Back</h2>
          <p className="text-slate-500 font-medium">Please enter your details to sign in.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          {message && (
            <div className="p-4 bg-brand-blue-primary/10 border border-brand-blue-primary/20 text-brand-blue-primary text-sm font-bold rounded-xl animate-fade-in">
              {message}
            </div>
          )}
          {error && (
            <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-sm font-bold rounded-xl animate-shake">
              {error}
            </div>
          )}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Email Address</label>
              <input
                type="email"
                required
                className="block w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-medium focus:ring-2 focus:ring-brand-blue-primary/20 focus:border-brand-blue-primary transition-premium"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Password</label>
              <input
                type="password"
                required
                className="block w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-medium focus:ring-2 focus:ring-brand-blue-primary/20 focus:border-brand-blue-primary transition-premium"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            disabled={loading}
            className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-black rounded-2xl text-white bg-slate-900 hover:bg-brand-blue-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue-primary disabled:opacity-50 transition-premium shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          <p className="text-center text-sm font-bold text-slate-500">
            Don't have an account?{' '}
            <Link to="/register" className="text-brand-blue-primary hover:text-brand-blue-dark transition-premium">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;