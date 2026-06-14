import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Heart, LogIn, Eye, EyeOff } from 'lucide-react';

export default function SignInPage() {
  const { signIn } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const from = location.state?.from?.pathname || '/';

  const validate = () => {
    const errs = {};
    if (!email.trim()) {
      errs.email = t('auth.errEmailRequired');
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = t('auth.errEmailFormat');
    }
    if (!password) {
      errs.password = t('auth.errPasswordRequired');
    } else if (password.length < 6) {
      errs.password = t('auth.errPasswordLength');
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    const result = signIn(email, password);
    if (result.success) {
      const role = result.user.role;
      const dashboardMap = {
        donor: '/donor-dashboard',
        hospital: '/hospital-dashboard',
        bloodBank: '/inventory',
      };
      navigate(from !== '/signin' && from !== '/signup' ? from : (dashboardMap[role] || '/'), { replace: true });
    } else {
      setServerError(result.error);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl border border-slate-100 shadow-xl space-y-7 animate-fade-in">
        {/* Brand */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center bg-brand-600 p-3 rounded-2xl text-white shadow-lg shadow-brand-200 mx-auto">
            <Heart className="w-7 h-7 fill-current" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">{t('auth.signInTitle')}</h1>
          <p className="text-sm text-slate-500">{t('auth.signInSubtitle')}</p>
        </div>

        {/* Demo Accounts Info */}
        <div className="bg-heal-50 border border-heal-100 p-3 rounded-xl text-xs text-heal-800 space-y-1">
          <p className="font-bold text-heal-700">{t('auth.demoAccounts')}</p>
          <p><span className="font-semibold">Donor:</span> donor@yusr.ma / donor123</p>
          <p><span className="font-semibold">Hospital:</span> hospital@yusr.ma / hospital123</p>
          <p><span className="font-semibold">Blood Bank:</span> bank@yusr.ma / bank123</p>
        </div>

        {serverError && (
          <div className="bg-brand-50 border border-brand-100 p-3 rounded-xl text-sm text-brand-700 font-semibold">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('auth.email')}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border ${errors.email ? 'border-brand-500 focus:ring-brand-200' : 'border-slate-200 focus:ring-heal-200'} focus:outline-none focus:ring-4 transition-all`}
              placeholder="name@example.com"
            />
            {errors.email && <p className="text-xs text-brand-600 font-semibold">{errors.email}</p>}
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold text-slate-700">{t('auth.password')}</label>
              <Link to="/forgot-password" className="text-xs text-heal-600 hover:text-heal-700 font-semibold hover:underline">
                {t('auth.forgotPassword')}
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border ${errors.password ? 'border-brand-500 focus:ring-brand-200' : 'border-slate-200 focus:ring-heal-200'} focus:outline-none focus:ring-4 transition-all pr-11`}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-brand-600 font-semibold">{errors.password}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-brand-100 transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
          >
            <LogIn className="w-4.5 h-4.5" />
            {t('auth.signInBtn')}
          </button>
        </form>

        <p className="text-center text-sm text-slate-500">
          {t('auth.noAccount')}{' '}
          <Link to="/signup" className="text-brand-600 hover:text-brand-700 font-bold hover:underline">
            {t('auth.signUpLink')}
          </Link>
        </p>
      </div>
    </div>
  );
}
