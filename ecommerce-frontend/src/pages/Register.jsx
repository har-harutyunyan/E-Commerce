import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../features/auth/authSlice';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [form, setForm] = useState({ email: '', password: '', firstName: '', lastName: '' });
  const { loading, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(register(form));
    if (!res.error) navigate('/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 animate-fade-in">
      <div className="max-w-md w-full space-y-8 glass-card rounded-[2.5rem] p-10 md:p-12 hover:shadow-2xl transition-premium backdrop-blur-2xl">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-brand-blue-primary to-brand-green-primary rounded-2xl shadow-lg mb-4">
             <span className="text-white font-black text-2xl">E</span>
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Create Account</h2>
          <p className="text-slate-500 font-medium">Join us and start your journey today.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          {error && (
            <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-sm font-bold rounded-xl animate-shake">
              {error}
            </div>
          )}
          <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">First Name</label>
              <input
                type="text"
                required
                className="block w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-medium focus:ring-2 focus:ring-brand-blue-primary/20 focus:border-brand-blue-primary transition-premium"
                placeholder="John"
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Last Name</label>
              <input
                type="text"
                required
                className="block w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-medium focus:ring-2 focus:ring-brand-blue-primary/20 focus:border-brand-blue-primary transition-premium"
                placeholder="Doe"
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              />
            </div>
          </div>
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Email Address</label>
              <input
                type="email"
                required
                className="block w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-medium focus:ring-2 focus:ring-brand-blue-primary/20 focus:border-brand-blue-primary transition-premium"
                placeholder="name@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Password</label>
              <input
                type="password"
                required
                className="block w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-medium focus:ring-2 focus:ring-brand-blue-primary/20 focus:border-brand-blue-primary transition-premium"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
          </div>

          <button
            disabled={loading}
            className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-black rounded-2xl text-white bg-slate-900 hover:bg-brand-blue-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue-primary disabled:opacity-50 transition-premium shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>

          <p className="text-center text-sm font-bold text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-blue-primary hover:text-brand-blue-dark transition-premium">
              Sign in instead
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;