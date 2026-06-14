import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Heart, Mail, CheckCircle2, ArrowLeft } from 'lucide-react';

export default function ForgotPasswordPage() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError(t('auth.errEmailFormat'));
      return;
    }
    setSent(true);
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl border border-slate-100 shadow-xl space-y-7 animate-fade-in">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center bg-brand-600 p-3 rounded-2xl text-white shadow-lg shadow-brand-200 mx-auto">
            <Heart className="w-7 h-7 fill-current" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">{t('auth.forgotTitle')}</h1>
          <p className="text-sm text-slate-500">{t('auth.forgotSubtitle')}</p>
        </div>

        {sent ? (
          <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl text-center space-y-3 animate-fade-in">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h2 className="text-lg font-bold text-emerald-900">{t('auth.forgotSent')}</h2>
            <p className="text-emerald-700 text-xs font-semibold">
              {t('auth.forgotSentDesc')}
            </p>
            <Link
              to="/signin"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-heal-600 hover:text-heal-700 hover:underline mt-2"
            >
              <ArrowLeft className="w-4 h-4" />
              {t('auth.backToSignIn')}
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">{t('auth.email')}</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border ${error ? 'border-brand-500' : 'border-slate-200'} focus:outline-none focus:ring-4 focus:ring-heal-200 transition-all pl-10`}
                  placeholder="name@example.com"
                />
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              </div>
              {error && <p className="text-xs text-brand-600 font-semibold">{error}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-brand-100 transition-all flex items-center justify-center gap-2"
            >
              {t('auth.resetBtn')}
            </button>

            <p className="text-center">
              <Link to="/signin" className="text-sm text-heal-600 hover:text-heal-700 font-semibold hover:underline inline-flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" />
                {t('auth.backToSignIn')}
              </Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
