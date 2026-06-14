import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Heart, UserPlus, Eye, EyeOff } from 'lucide-react';

export default function SignUpPage() {
  const { signUp } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = t('auth.errNameRequired');
    if (!form.email.trim()) {
      errs.email = t('auth.errEmailRequired');
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = t('auth.errEmailFormat');
    }
    if (!form.password) {
      errs.password = t('auth.errPasswordRequired');
    } else if (form.password.length < 6) {
      errs.password = t('auth.errPasswordLength');
    }
    if (form.password !== form.confirmPassword) {
      errs.confirmPassword = t('auth.errPasswordMatch');
    }
    if (!form.role) errs.role = t('auth.errRoleRequired');
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    const result = signUp(form.name, form.email, form.password, form.role);
    if (result.success) {
      const dashboardMap = {
        donor: '/donor-dashboard',
        hospital: '/hospital-dashboard',
        bloodBank: '/inventory',
      };
      navigate(dashboardMap[result.user.role] || '/', { replace: true });
    } else {
      setServerError(result.error);
    }
  };

  const roleOptions = [
    { value: 'donor', label: t('auth.roleDonor'), icon: '🩸' },
    { value: 'hospital', label: t('auth.roleHospital'), icon: '🏥' },
    { value: 'bloodBank', label: t('auth.roleBloodBank'), icon: '🏦' },
  ];

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl border border-slate-100 shadow-xl space-y-7 animate-fade-in">
        {/* Brand */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center bg-brand-600 p-3 rounded-2xl text-white shadow-lg shadow-brand-200 mx-auto">
            <Heart className="w-7 h-7 fill-current" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">{t('auth.signUpTitle')}</h1>
          <p className="text-sm text-slate-500">{t('auth.signUpSubtitle')}</p>
        </div>

        {serverError && (
          <div className="bg-brand-50 border border-brand-100 p-3 rounded-xl text-sm text-brand-700 font-semibold">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('auth.fullName')}</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 rounded-xl border ${errors.name ? 'border-brand-500' : 'border-slate-200'} focus:outline-none focus:ring-4 focus:ring-heal-200 transition-all`}
              placeholder={t('auth.namePlaceholder')}
            />
            {errors.name && <p className="text-xs text-brand-600 font-semibold">{errors.name}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('auth.email')}</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 rounded-xl border ${errors.email ? 'border-brand-500' : 'border-slate-200'} focus:outline-none focus:ring-4 focus:ring-heal-200 transition-all`}
              placeholder="name@example.com"
            />
            {errors.email && <p className="text-xs text-brand-600 font-semibold">{errors.email}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">{t('auth.password')}</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 rounded-xl border ${errors.password ? 'border-brand-500' : 'border-slate-200'} focus:outline-none focus:ring-4 focus:ring-heal-200 transition-all pr-11`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-brand-600 font-semibold">{errors.password}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">{t('auth.confirmPassword')}</label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                className={`w-full px-4 py-2.5 rounded-xl border ${errors.confirmPassword ? 'border-brand-500' : 'border-slate-200'} focus:outline-none focus:ring-4 focus:ring-heal-200 transition-all`}
                placeholder="••••••••"
              />
              {errors.confirmPassword && <p className="text-xs text-brand-600 font-semibold">{errors.confirmPassword}</p>}
            </div>
          </div>

          {/* Role Selection */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">{t('auth.selectRole')}</label>
            <div className="grid grid-cols-3 gap-2">
              {roleOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, role: opt.value }))}
                  className={`py-3 px-2 text-xs font-bold rounded-xl border-2 transition-all flex flex-col items-center gap-1.5 ${
                    form.role === opt.value
                      ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-md shadow-brand-100'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-lg">{opt.icon}</span>
                  {opt.label}
                </button>
              ))}
            </div>
            {errors.role && <p className="text-xs text-brand-600 font-semibold">{errors.role}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-brand-100 transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
          >
            <UserPlus className="w-4.5 h-4.5" />
            {t('auth.signUpBtn')}
          </button>
        </form>

        <p className="text-center text-sm text-slate-500">
          {t('auth.hasAccount')}{' '}
          <Link to="/signin" className="text-brand-600 hover:text-brand-700 font-bold hover:underline">
            {t('auth.signInLink')}
          </Link>
        </p>
      </div>
    </div>
  );
}
