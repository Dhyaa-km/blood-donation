import React from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { Award, Calendar, Heart, FileText, CheckCircle2, User, Phone, MapPin, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function DonorDashboard() {
  const { donorProfile } = useApp();
  const { t } = useLanguage();
  const navigate = useNavigate();

  if (!donorProfile) {
    return (
      <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl border border-slate-100 shadow-xl text-center space-y-4 py-12">
        <h2 className="text-xl font-bold text-slate-800">No Donor Profile Found</h2>
        <p className="text-slate-500 text-sm">Please register as a donor first to view your dashboard.</p>
        <button onClick={() => navigate('/register')} className="bg-brand-600 hover:bg-brand-700 text-white font-bold py-2.5 px-6 rounded-xl shadow">
          {t('register.btnSubmit')}
        </button>
      </div>
    );
  }

  const isEligible = donorProfile.eligibility.eligible;

  // Badge mapping to icons
  const getBadgeIcon = (badge) => {
    switch (badge) {
      case "First Drop":
        return <Heart className="w-8 h-8 text-brand-500 fill-current" />;
      case "Life Saver":
        return <Award className="w-8 h-8 text-heal-500" />;
      case "Guardian Angel":
        return <Award className="w-8 h-8 text-amber-500" />;
      default:
        return <Award className="w-8 h-8 text-slate-400" />;
    }
  };

  const getBadgeDescription = (badge) => {
    if (badge === "First Drop") return t('donorDash.badgeHeroDesc');
    if (badge === "Life Saver") return t('donorDash.badgeLifeDesc');
    if (badge === "Guardian Angel") return t('donorDash.badgeGuardianDesc');
    return "";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8">
      {/* Welcome header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">
            {t('donorDash.welcome', { name: donorProfile.name })}
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">Thank you for being a vital part of our life-saving community.</p>
        </div>
        
        {isEligible ? (
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 px-4 py-2 rounded-2xl text-emerald-800 font-bold text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            {t('donorDash.statusEligible')}
          </div>
        ) : (
          <div className="flex items-center gap-2 bg-amber-50 border border-amber-100 px-4 py-2 rounded-2xl text-amber-800 font-bold text-sm">
            <Calendar className="w-5 h-5 text-amber-600" />
            {t('donorDash.statusNotEligible', { date: donorProfile.eligibility.nextEligibleDate })}
          </div>
        )}
      </div>

      {/* Grid of Profile Details & Donation Impact */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="bg-slate-100 p-3 rounded-full text-slate-600">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-lg">Donor Profile</h2>
              <span className="text-xs font-semibold text-slate-400">Card ID: YUSR-{donorProfile.name.slice(0, 3).toUpperCase()}-90</span>
            </div>
          </div>
          
          <div className="space-y-4 text-sm text-slate-600">
            <div className="flex items-center gap-3">
              <MapPin className="w-4.5 h-4.5 text-slate-400 shrink-0" />
              <span>{donorProfile.location}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4.5 h-4.5 text-slate-400 shrink-0" />
              <span dir="ltr">{donorProfile.phone}</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4.5 h-4.5 text-slate-400 shrink-0" />
              <span>{donorProfile.email || 'N/A'}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100 text-center">
              <div className="bg-slate-50 p-2 rounded-xl">
                <span className="text-[10px] text-slate-400 block font-bold uppercase">Blood Group</span>
                <strong className="text-xl text-brand-600">{donorProfile.bloodType}</strong>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl">
                <span className="text-[10px] text-slate-400 block font-bold uppercase">Age / Weight</span>
                <strong className="text-sm text-slate-800">{donorProfile.age}y / {donorProfile.weight}kg</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Cards */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between space-y-6 lg:col-span-2">
          <h2 className="font-bold text-slate-900 text-lg border-b border-slate-100 pb-2">{t('donorDash.donationStats')}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 items-center">
            <div className="flex items-center gap-4 bg-brand-50/50 border border-brand-100 p-5 rounded-2xl">
              <div className="bg-brand-500 text-white p-4 rounded-full shadow-md shadow-brand-200">
                <Heart className="w-6 h-6 fill-current" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase">{t('donorDash.totalDonations')}</p>
                <p className="text-3xl font-extrabold text-slate-900">{donorProfile.history.length}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-heal-50/50 border border-heal-100 p-5 rounded-2xl">
              <div className="bg-heal-500 text-white p-4 rounded-full shadow-md shadow-heal-200">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase">{t('donorDash.savedLives')}</p>
                <p className="text-3xl font-extrabold text-slate-900">{donorProfile.history.length * 3}</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              onClick={() => navigate('/book-appointment')}
              disabled={!isEligible}
              className="w-full md:w-auto bg-heal-600 hover:bg-heal-700 disabled:bg-slate-100 disabled:text-slate-400 text-white text-sm font-semibold px-6 py-2.5 rounded-xl shadow transition-all"
            >
              Book Appointment slot
            </button>
          </div>
        </div>
      </div>

      {/* Rewards / Badges Section */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
        <h2 className="font-bold text-slate-900 text-lg border-b border-slate-100 pb-2">{t('donorDash.rewards')}</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {donorProfile.badges.map((badge, idx) => (
            <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-200 hover:bg-white transition-all">
              <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                {getBadgeIcon(badge)}
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">{badge}</h3>
                <p className="text-[11px] text-slate-500 leading-normal">{getBadgeDescription(badge)}</p>
              </div>
            </div>
          ))}
          {/* Missing badge display mock */}
          <div className="flex items-center gap-4 p-4 rounded-2xl border border-dashed border-slate-200 opacity-60">
            <div className="p-3 bg-slate-100 rounded-xl text-slate-400">
              <Award className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-bold text-slate-400 text-sm">Guardian Angel</h3>
              <p className="text-[11px] text-slate-400 leading-normal">{t('donorDash.badgeGuardianDesc')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* History log */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
        <h2 className="font-bold text-slate-900 text-lg border-b border-slate-100 pb-2">{t('donorDash.history')}</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold">
                <th className="py-3 px-4 text-start font-bold uppercase text-[10px] tracking-wider">{t('donorDash.date')}</th>
                <th className="py-3 px-4 text-start font-bold uppercase text-[10px] tracking-wider">{t('donorDash.type')}</th>
                <th className="py-3 px-4 text-start font-bold uppercase text-[10px] tracking-wider">{t('donorDash.units')}</th>
                <th className="py-3 px-4 text-start font-bold uppercase text-[10px] tracking-wider">Donation Center</th>
                <th className="py-3 px-4 text-start font-bold uppercase text-[10px] tracking-wider">{t('donorDash.certificate')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600 font-medium">
              {donorProfile.history.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-800">{record.date}</td>
                  <td className="py-3.5 px-4">
                    <span className="bg-heal-50 text-heal-700 text-xs px-2.5 py-0.5 rounded-full font-bold">
                      {record.type}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-bold">{record.volume}</td>
                  <td className="py-3.5 px-4">{record.center}</td>
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => alert(`Certificate ${record.certificateId} ready for download! (Simulated PDF export)`)}
                      className="text-xs text-brand-600 hover:text-brand-700 hover:underline flex items-center gap-1 font-semibold"
                    >
                      <FileText className="w-4 h-4" />
                      {t('donorDash.certDownload')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
