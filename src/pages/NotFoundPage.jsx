import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Heart, Home, SearchX } from 'lucide-react';

export default function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-8 animate-fade-in">
        {/* Large 404 */}
        <div className="relative">
          <p className="text-[120px] md:text-[160px] font-extrabold text-slate-100 leading-none select-none">404</p>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-brand-50 p-4 rounded-full border border-brand-100 shadow-lg">
              <SearchX className="w-10 h-10 text-brand-600" />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold text-slate-900">{t('notFound.title')}</h1>
          <p className="text-slate-500 text-sm leading-relaxed">{t('notFound.subtitle')}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="bg-brand-600 hover:bg-brand-700 text-white font-bold py-2.5 px-6 rounded-xl shadow-lg shadow-brand-100 transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
          >
            <Home className="w-4 h-4" />
            {t('notFound.goHome')}
          </Link>
          <Link
            to="/signin"
            className="bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-700 font-bold py-2.5 px-6 rounded-xl transition-all text-center"
          >
            {t('auth.signInBtn')}
          </Link>
        </div>

        <div className="flex items-center justify-center gap-2 text-slate-400 text-xs font-semibold">
          <Heart className="w-3.5 h-3.5 text-brand-400 fill-current" />
          <span>Yusr Blood Donation Platform</span>
        </div>
      </div>
    </div>
  );
}
