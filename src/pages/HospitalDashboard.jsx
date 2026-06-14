import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { Activity, ShieldAlert, CheckCircle2, User, Phone, Map, Plus, Clock, Ban } from 'lucide-react';

export default function HospitalDashboard() {
  const { requests, matchedDonors, fulfillRequest } = useApp();
  const { t } = useLanguage();
  const navigate = useNavigate();

  // Active requests (excluding fulfilled or cancelled for major panel, but showing everything in list)
  const activeRequests = requests.filter(r => r.status === "Searching Donors...");

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">{t('hospitalDash.title')}</h1>
          <p className="text-slate-500 text-sm mt-0.5">Manage live emergency broadcasts and view real-time donor dispatches.</p>
        </div>
        <button
          onClick={() => navigate('/request-blood')}
          className="bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl shadow-lg shadow-brand-100 flex items-center gap-2 transition-all hover:-translate-y-0.5"
        >
          <Plus className="w-5 h-5" />
          {t('hospitalDash.addRequest')}
        </button>
      </div>

      {/* Main Grid: Active Requests List vs Live Matching Responses */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Requests List */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="font-bold text-slate-800 text-lg flex items-center gap-2">
            <Activity className="w-5 h-5 text-brand-500" />
            {t('hospitalDash.activeRequests')}
          </h2>

          {requests.length === 0 ? (
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center py-16 text-slate-400">
              <ShieldAlert className="w-12 h-12 stroke-[1.5] mx-auto mb-2" />
              <p className="text-sm">{t('hospitalDash.noRequests')}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {requests.map((req) => (
                <div 
                  key={req.id} 
                  className={`bg-white p-5 rounded-2xl border transition-all ${
                    req.status === 'Fulfilled' ? 'border-emerald-100 bg-emerald-50/10' : 'border-slate-100 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="bg-brand-50 text-brand-600 font-black text-xs px-2.5 py-1 rounded-lg">
                          {req.bloodType}
                        </span>
                        <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                          req.urgencyKey === 'urgImmediate' ? 'bg-red-100 text-red-700' :
                          req.urgencyKey === 'urg24h' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {t(`request.${req.urgencyKey}`)}
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold">{req.id}</span>
                      </div>
                      
                      <h3 className="font-extrabold text-slate-900 text-base">{req.hospitalName}</h3>
                      <p className="text-slate-500 text-xs font-semibold flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {req.date} • Patient: {req.patientName || 'Anonymous'}
                      </p>
                      
                      {req.notes && (
                        <p className="text-slate-500 text-xs bg-slate-50 p-2 rounded-lg border border-slate-100 inline-block">
                          {req.notes}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col items-end justify-between h-full gap-4 shrink-0">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                        req.status === 'Fulfilled' ? 'bg-emerald-100 text-emerald-800' : 'bg-brand-50 text-brand-800 animate-pulse'
                      }`}>
                        {req.status === 'Fulfilled' ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Activity className="w-3.5 h-3.5" />}
                        {req.status === 'Fulfilled' ? t('hospitalDash.fulfilled') : t('hospitalDash.pending')}
                      </span>

                      {req.status !== 'Fulfilled' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => fulfillRequest(req.id)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-1 transition-all"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {t('hospitalDash.markFulfilled')}
                          </button>
                          <button
                            onClick={() => navigate('/donor-matching')}
                            className="bg-heal-600 hover:bg-heal-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-1 transition-all"
                          >
                            <Map className="w-3.5 h-3.5" />
                            Match Map
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Matched Donors Grid */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-bold text-slate-800 text-lg flex items-center gap-2">
            <User className="w-5 h-5 text-heal-500" />
            {t('hospitalDash.matchedDonors')}
          </h2>

          {activeRequests.length === 0 ? (
            <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl text-center py-16 text-slate-400">
              <Plus className="w-12 h-12 stroke-[1.5] mx-auto mb-2 text-slate-300" />
              <p className="text-sm">Create a live request to match compatible donors.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {matchedDonors.map((donor) => (
                <div key={donor.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs">
                        {donor.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm">{donor.name}</h4>
                        <p className="text-[10px] text-slate-400 font-semibold">{donor.distance} km away</p>
                      </div>
                    </div>
                    <span className="bg-brand-50 text-brand-600 font-black text-xs px-2 py-0.5 rounded-md">
                      {donor.bloodType}
                    </span>
                  </div>

                  <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs">
                    <span className="text-slate-500">Status:</span>
                    <strong className={`font-bold ${
                      donor.statusKey === 'responseArrived' ? 'text-emerald-600' : 'text-heal-600'
                    }`}>
                      {t(`hospitalDash.${donor.statusKey}`)}
                    </strong>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-center text-xs">
                    <button
                      onClick={() => alert(`Calling ${donor.name} at ${donor.phone}...`)}
                      className="bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-bold py-2 rounded-lg flex items-center justify-center gap-1 transition-all"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {t('hospitalDash.btnCall')}
                    </button>
                    <button
                      onClick={() => navigate('/donor-matching')}
                      className="bg-heal-50 hover:bg-heal-100 text-heal-700 font-bold py-2 rounded-lg flex items-center justify-center gap-1 transition-all"
                    >
                      <Map className="w-3.5 h-3.5" />
                      {t('hospitalDash.btnMap')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
