import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import LandingPage from './pages/LandingPage';
import DonorRegisterPage from './pages/DonorRegisterPage';
import DonorDashboard from './pages/DonorDashboard';
import EmergencyRequestPage from './pages/EmergencyRequestPage';
import HospitalDashboard from './pages/HospitalDashboard';
import DonorMatchingPage from './pages/DonorMatchingPage';
import AppointmentBookingPage from './pages/AppointmentBookingPage';
import InventoryPage from './pages/InventoryPage';
import NotificationsPanel from './components/NotificationsPanel';
import { Heart, Bell, Menu, X, ShieldAlert, Globe, User, ChevronDown } from 'lucide-react';

function NavigationMenu() {
  const { currentRole } = useApp();
  const { t } = useLanguage();
  const location = useLocation();

  const getLinkClass = (path) => {
    const base = "px-3 py-2 rounded-xl text-sm font-semibold transition-all ";
    const active = "bg-brand-50 text-brand-600 font-extrabold";
    const inactive = "text-slate-600 hover:bg-slate-50 hover:text-slate-900";
    return base + (location.pathname === path ? active : inactive);
  };

  return (
    <nav className="hidden md:flex items-center gap-1">
      <Link to="/" className={getLinkClass('/')}>{t('nav.home')}</Link>
      
      {/* Role specific or default links */}
      {(currentRole === 'guest' || currentRole === 'donor') && (
        <>
          <Link to="/register" className={getLinkClass('/register')}>{t('nav.registerDonor')}</Link>
          <Link to="/book-appointment" className={getLinkClass('/book-appointment')}>{t('nav.appointmentBooking')}</Link>
          <Link to="/donor-dashboard" className={getLinkClass('/donor-dashboard')}>{t('nav.donorDashboard')}</Link>
        </>
      )}

      {(currentRole === 'guest' || currentRole === 'hospital') && (
        <>
          <Link to="/request-blood" className={getLinkClass('/request-blood')}>{t('nav.requestBlood')}</Link>
          <Link to="/hospital-dashboard" className={getLinkClass('/hospital-dashboard')}>{t('nav.hospitalDashboard')}</Link>
          <Link to="/donor-matching" className={getLinkClass('/donor-matching')}>{t('nav.donorMatching')}</Link>
        </>
      )}

      {(currentRole === 'guest' || currentRole === 'bloodBank') && (
        <Link to="/inventory" className={getLinkClass('/inventory')}>{t('nav.bloodInventory')}</Link>
      )}
    </nav>
  );
}

function MobileMenu({ isOpen, toggleOpen }) {
  const { currentRole } = useApp();
  const { t } = useLanguage();
  const location = useLocation();

  if (!isOpen) return null;

  const getLinkClass = (path) => {
    const base = "block px-4 py-3 rounded-xl text-base font-bold transition-all ";
    const active = "bg-brand-50 text-brand-600";
    const inactive = "text-slate-600 hover:bg-slate-50";
    return base + (location.pathname === path ? active : inactive);
  };

  return (
    <div className="md:hidden border-t border-slate-100 bg-white p-4 space-y-2 animate-fade-in shadow-lg absolute left-0 right-0 z-30">
      <Link to="/" onClick={toggleOpen} className={getLinkClass('/')}>{t('nav.home')}</Link>

      {(currentRole === 'guest' || currentRole === 'donor') && (
        <>
          <Link to="/register" onClick={toggleOpen} className={getLinkClass('/register')}>{t('nav.registerDonor')}</Link>
          <Link to="/book-appointment" onClick={toggleOpen} className={getLinkClass('/book-appointment')}>{t('nav.appointmentBooking')}</Link>
          <Link to="/donor-dashboard" onClick={toggleOpen} className={getLinkClass('/donor-dashboard')}>{t('nav.donorDashboard')}</Link>
        </>
      )}

      {(currentRole === 'guest' || currentRole === 'hospital') && (
        <>
          <Link to="/request-blood" onClick={toggleOpen} className={getLinkClass('/request-blood')}>{t('nav.requestBlood')}</Link>
          <Link to="/hospital-dashboard" onClick={toggleOpen} className={getLinkClass('/hospital-dashboard')}>{t('nav.hospitalDashboard')}</Link>
          <Link to="/donor-matching" onClick={toggleOpen} className={getLinkClass('/donor-matching')}>{t('nav.donorMatching')}</Link>
        </>
      )}

      {(currentRole === 'guest' || currentRole === 'bloodBank') && (
        <Link to="/inventory" onClick={toggleOpen} className={getLinkClass('/inventory')}>{t('nav.bloodInventory')}</Link>
      )}
    </div>
  );
}

function HeaderWrapper() {
  const { currentRole, setCurrentRole, notifications } = useApp();
  const { locale, setLocale, t, dir } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-6 shrink-0">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-brand-600 p-2 rounded-xl text-white shadow-md shadow-brand-100 animate-pulse">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-brand-600 to-heal-600 bg-clip-text text-transparent">
                Yusr
              </span>
            </Link>
            
            {/* Desktop Navigation */}
            <NavigationMenu />
          </div>

          {/* Action Tools: Switcher, Locale, Notification, Burger */}
          <div className="flex items-center gap-2 md:gap-3">
            
            {/* User Role Switcher Dropdown */}
            <div className="relative group shrink-0">
              <button className="bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl px-2.5 py-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700 transition-all select-none">
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden sm:inline text-slate-500 font-semibold">{t('app.role')}:</span>
                <span className="text-brand-600 uppercase font-black">
                  {currentRole === 'guest' && t('app.guest')}
                  {currentRole === 'donor' && t('app.donor')}
                  {currentRole === 'hospital' && t('app.hospital')}
                  {currentRole === 'bloodBank' && t('app.bloodBank')}
                </span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>
              
              {/* Dropdown Menu on hover */}
              <div className={`absolute ${dir === 'rtl' ? 'left-0' : 'right-0'} top-8 pt-2 w-48 hidden group-hover:block z-50`}>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-xl p-1.5 space-y-1">
                  <p className="text-[10px] text-slate-400 font-extrabold tracking-wider px-2 py-1 uppercase">{t('app.changeRole')}</p>
                  
                  <button 
                    onClick={() => setCurrentRole('guest')}
                    className={`w-full text-start px-2 py-1.5 text-xs font-bold rounded-lg ${currentRole === 'guest' ? 'bg-slate-50 text-brand-600' : 'text-slate-700 hover:bg-slate-50'}`}
                  >
                    {t('app.guest')}
                  </button>
                  <button 
                    onClick={() => setCurrentRole('donor')}
                    className={`w-full text-start px-2 py-1.5 text-xs font-bold rounded-lg ${currentRole === 'donor' ? 'bg-slate-50 text-brand-600' : 'text-slate-700 hover:bg-slate-50'}`}
                  >
                    {t('app.donor')}
                  </button>
                  <button 
                    onClick={() => setCurrentRole('hospital')}
                    className={`w-full text-start px-2 py-1.5 text-xs font-bold rounded-lg ${currentRole === 'hospital' ? 'bg-slate-50 text-brand-600' : 'text-slate-700 hover:bg-slate-50'}`}
                  >
                    {t('app.hospital')}
                  </button>
                  <button 
                    onClick={() => setCurrentRole('bloodBank')}
                    className={`w-full text-start px-2 py-1.5 text-xs font-bold rounded-lg ${currentRole === 'bloodBank' ? 'bg-slate-50 text-brand-600' : 'text-slate-700 hover:bg-slate-50'}`}
                  >
                    {t('app.bloodBank')}
                  </button>
                </div>
              </div>
            </div>

            {/* Language Switcher */}
            <div className="relative group shrink-0">
              <button className="bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl p-2 text-slate-600 flex items-center justify-center transition-all select-none">
                <Globe className="w-4 h-4" />
                <span className="text-xs uppercase font-extrabold ml-1.5 mr-1.5">{locale}</span>
              </button>
              
              <div className={`absolute ${dir === 'rtl' ? 'left-0' : 'right-0'} top-8 pt-2 w-28 hidden group-hover:block z-50`}>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-xl p-1.5 space-y-0.5 font-bold">
                  <button 
                    onClick={() => setLocale('en')}
                    className={`w-full text-center px-2 py-1 text-xs rounded-lg ${locale === 'en' ? 'bg-slate-50 text-brand-600 font-extrabold' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    English (EN)
                  </button>
                  <button 
                    onClick={() => setLocale('fr')}
                    className={`w-full text-center px-2 py-1 text-xs rounded-lg ${locale === 'fr' ? 'bg-slate-50 text-brand-600 font-extrabold' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    Français (FR)
                  </button>
                  <button 
                    onClick={() => setLocale('ar')}
                    className={`w-full text-center px-2 py-1 text-xs rounded-lg ${locale === 'ar' ? 'bg-slate-50 text-brand-600 font-extrabold' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    العربية (AR)
                  </button>
                </div>
              </div>
            </div>

            {/* Notifications Bell */}
            <button 
              onClick={() => setIsNotifOpen(true)}
              className="relative bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-xl p-2 text-slate-600 flex items-center justify-center transition-all"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-500 text-white font-extrabold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Burger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden bg-slate-50 border border-slate-200 rounded-xl p-2 text-slate-600 flex items-center justify-center transition-all"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
        
        {/* Mobile menu container */}
        <MobileMenu isOpen={isMobileMenuOpen} toggleOpen={() => setIsMobileMenuOpen(false)} />
      </header>

      {/* Slide-out notifications drawer */}
      <NotificationsPanel isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
    </>
  );
}

function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <HeaderWrapper />

      {/* Main Routed Area */}
      <main className="flex-1 py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full animate-fade-in">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/register" element={<DonorRegisterPage />} />
          <Route path="/donor-dashboard" element={<DonorDashboard />} />
          <Route path="/request-blood" element={<EmergencyRequestPage />} />
          <Route path="/hospital-dashboard" element={<HospitalDashboard />} />
          <Route path="/donor-matching" element={<DonorMatchingPage />} />
          <Route path="/book-appointment" element={<AppointmentBookingPage />} />
          <Route path="/inventory" element={<InventoryPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-6 mt-16">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-semibold">
          <div className="flex items-center gap-2">
            <span className="bg-brand-100 text-brand-600 p-1.5 rounded-lg">
              <Heart className="w-3.5 h-3.5 fill-current" />
            </span>
            <span>Yusr © 2026 Blood Donation Innovation. All Rights Reserved.</span>
          </div>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-slate-600">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:text-slate-600">Terms of Service</a>
            <span>•</span>
            <a href="#support" className="hover:text-slate-600">Support Helpline</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppProvider>
        <Router>
          <MainLayout />
        </Router>
      </AppProvider>
    </LanguageProvider>
  );
}
