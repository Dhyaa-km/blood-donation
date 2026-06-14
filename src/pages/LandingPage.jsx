import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Heart, Activity, ShieldAlert, Award, Calendar, CheckSquare } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();
  const { t, dir } = useLanguage();

  return (
    <div className="space-y-12">
      {/* Urgent Request Ticker Banner */}
      <div className="bg-brand-50 border-y border-brand-100 py-3 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-3">
          <span className="flex items-center gap-1 bg-brand-600 text-white text-xs px-2.5 py-1 rounded-full font-bold uppercase animate-pulse shrink-0">
            <ShieldAlert className="w-3.5 h-3.5" />
            {t('landing.urgentTitle')}
          </span>
          <div className="overflow-hidden relative flex-1 h-5">
            <p className={`absolute whitespace-nowrap text-sm text-brand-900 font-semibold ${
              dir === 'rtl' ? 'animate-marquee-rtl right-0' : 'animate-marquee left-0'
            }`}>
              {t('landing.urgentTicker')}
            </p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
        <div className="lg:col-span-7 space-y-6 text-center lg:text-start">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {t('landing.heroTitle').split(' ').map((word, i, arr) => 
              i === arr.length - 1 || i === arr.length - 2 ? (
                <span key={i} className="text-brand-600 block sm:inline">{word} </span>
              ) : (
                word + " "
              )
            )}
          </h1>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            {t('landing.heroSubtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button
              onClick={() => navigate('/register')}
              className="bg-brand-600 hover:bg-brand-700 text-white text-base font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-brand-200 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <Heart className="w-5 h-5 fill-current" />
              {t('landing.btnRegister')}
            </button>
            <button
              onClick={() => navigate('/request-blood')}
              className="bg-white border-2 border-slate-200 hover:border-brand-500 hover:text-brand-600 text-slate-700 text-base font-semibold px-8 py-3.5 rounded-xl transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <ShieldAlert className="w-5 h-5" />
              {t('landing.btnRequest')}
            </button>
          </div>
        </div>

        {/* Visual Mockup/Illustration side */}
        <div className="lg:col-span-5 flex justify-center relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-brand-100 to-heal-100 rounded-full blur-3xl opacity-30 -z-10"></div>
          
          <div className="relative w-80 h-80 bg-white rounded-3xl shadow-2xl p-6 border border-slate-100 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="bg-brand-50 p-3 rounded-2xl">
                <Heart className="w-8 h-8 text-brand-600 fill-current animate-heartbeat" />
              </div>
              <span className="bg-heal-50 text-heal-700 font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1">
                <Activity className="w-3.5 h-3.5" />
                Live Status
              </span>
            </div>
            
            <div className="space-y-2">
              <div className="w-2/3 h-4 bg-slate-100 rounded-lg"></div>
              <div className="w-full h-8 bg-slate-50 border border-dashed border-slate-200 rounded-lg flex items-center justify-center text-xs text-slate-500 font-medium">
                Pulse Beacon Active
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Matched Donors</p>
                <p className="text-xl font-extrabold text-slate-800">14 compatible</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs font-bold shadow-md animate-pulse">
                ✓
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="bg-slate-900 text-white py-12 px-4 rounded-3xl max-w-7xl mx-auto shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-heal-950/45 via-slate-900 to-slate-900 -z-10"></div>
        <h2 className="text-center text-2xl font-bold mb-10 text-slate-200 tracking-wide">
          {t('landing.statsTitle')}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto text-center">
          <div className="space-y-2">
            <p className="text-3xl md:text-4xl font-extrabold text-brand-400">4,289</p>
            <p className="text-xs md:text-sm text-slate-400 font-medium">{t('landing.statDonors')}</p>
          </div>
          <div className="space-y-2">
            <p className="text-3xl md:text-4xl font-extrabold text-heal-400">12,840</p>
            <p className="text-xs md:text-sm text-slate-400 font-medium">{t('landing.statSaved')}</p>
          </div>
          <div className="space-y-2">
            <p className="text-3xl md:text-4xl font-extrabold text-brand-400">25</p>
            <p className="text-xs md:text-sm text-slate-400 font-medium">{t('landing.statHospitals')}</p>
          </div>
          <div className="space-y-2">
            <p className="text-3xl md:text-4xl font-extrabold text-heal-400">984</p>
            <p className="text-xs md:text-sm text-slate-400 font-medium">{t('landing.statInventory')}</p>
          </div>
        </div>
      </section>

      {/* Key Advantages Grid */}
      <section className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <h2 className="text-3xl font-extrabold text-center text-slate-950">
          {t('landing.whyTitle')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center space-y-4">
            <div className="bg-brand-50 p-4 rounded-xl text-brand-600">
              <Heart className="w-8 h-8 fill-current" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">{t('landing.why1Title')}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{t('landing.why1Desc')}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center space-y-4">
            <div className="bg-heal-50 p-4 rounded-xl text-heal-600">
              <Activity className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">{t('landing.why2Title')}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{t('landing.why2Desc')}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center space-y-4">
            <div className="bg-amber-50 p-4 rounded-xl text-amber-600">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">{t('landing.why3Title')}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{t('landing.why3Desc')}</p>
          </div>
        </div>
      </section>

      {/* Styles for custom scrolling ticker inline */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        @keyframes marquee-rtl {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        .animate-marquee-rtl {
          animation: marquee-rtl 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
