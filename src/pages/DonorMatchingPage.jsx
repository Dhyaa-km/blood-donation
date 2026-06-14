import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Sliders, ShieldAlert, CheckCircle2, UserCheck } from 'lucide-react';
import MapPlaceholder from '../components/MapPlaceholder';

export default function DonorMatchingPage() {
  const { requests, matchedDonors, dispatchAlerts } = useApp();
  const { t } = useLanguage();
  const [radius, setRadius] = useState(15);
  const [activeRequestIdx, setActiveRequestIdx] = useState(0);
  const [dispatched, setDispatched] = useState(false);

  const activeRequest = requests[activeRequestIdx] || null;

  // Filter donor list by distance
  const filteredDonors = activeRequest
    ? matchedDonors.filter(donor => donor.distance <= radius)
    : [];

  const handleDispatch = () => {
    dispatchAlerts();
    setDispatched(true);
    setTimeout(() => {
      setDispatched(false);
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <h1 className="text-3xl font-extrabold text-slate-900">{t('matching.title')}</h1>
        <p className="text-slate-500 text-sm mt-0.5">{t('matching.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left column: Filters & Info */}
        <div className="lg:col-span-4 space-y-6">
          {/* Request Selector */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h2 className="font-bold text-slate-800 text-base flex items-center gap-2">
              <MapPin className="w-5 h-5 text-brand-600" />
              Active Target Request
            </h2>
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase">Select Blood Request</label>
              <select
                value={activeRequestIdx}
                onChange={(e) => setActiveRequestIdx(parseInt(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-heal-200 transition-all text-sm font-semibold"
              >
                {requests.map((req, idx) => (
                  <option key={req.id} value={idx}>
                    {req.bloodType} - {req.hospitalName} ({req.id})
                  </option>
                ))}
              </select>
            </div>

            {activeRequest && (
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs text-slate-600">
                <div>
                  <span className="text-slate-400 block font-bold uppercase text-[9px]">Hospital Location</span>
                  <span className="font-bold text-slate-800">{activeRequest.location}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-bold uppercase text-[9px]">Compatibility Match</span>
                  <span className="font-bold text-slate-800">Only O- and compatible negative blood groups.</span>
                </div>
              </div>
            )}
          </div>

          {/* Range Slider Filter */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-5">
            <h2 className="font-bold text-slate-800 text-base flex items-center gap-2">
              <Sliders className="w-5 h-5 text-heal-500" />
              Filter Matching Radius
            </h2>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm font-semibold text-slate-700">
                <span>Distance limit</span>
                <span className="text-brand-600 font-extrabold">{radius} km</span>
              </div>
              <input
                type="range"
                min="1"
                max="25"
                value={radius}
                onChange={(e) => setRadius(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-400">
                <span>1 km</span>
                <span>10 km</span>
                <span>25 km</span>
              </div>
            </div>

            <div className="bg-heal-50/50 p-4 rounded-2xl border border-heal-100 flex items-center justify-between text-xs">
              <span className="text-slate-600 font-medium">{t('matching.donorsFound')}:</span>
              <strong className="text-base text-heal-700 font-extrabold">{filteredDonors.length} donors</strong>
            </div>
          </div>

          {/* Action Dispatch */}
          {activeRequest && activeRequest.status !== 'Fulfilled' && (
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-3 text-center">
              <p className="text-xs text-slate-400 font-semibold">{t('matching.alertStatus')}</p>
              
              {dispatched ? (
                <div className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 animate-fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {t('matching.alertDispatched')}
                </div>
              ) : (
                <button
                  onClick={handleDispatch}
                  className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-brand-100 transition-all flex items-center justify-center gap-2"
                >
                  <ShieldAlert className="w-5 h-5" />
                  {t('matching.btnAlert')}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right column: Interactive Map View */}
        <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col space-y-4">
          <h2 className="font-bold text-slate-800 text-lg flex items-center gap-2">
            <UserCheck className="w-5.5 h-5.5 text-heal-500" />
            Live Dispatch Visualizer
          </h2>

          <MapPlaceholder 
            requestLocation={activeRequest?.location} 
            donorList={matchedDonors} 
            radius={radius} 
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {filteredDonors.map((donor) => (
              <div key={donor.id} className="p-3 rounded-2xl border border-slate-100 bg-slate-50 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-slate-800">{donor.name}</p>
                  <p className="text-[10px] text-slate-400 font-bold">{donor.distance} km • {donor.status}</p>
                </div>
                <span className="bg-brand-100 text-brand-700 font-black px-2 py-0.5 rounded">
                  {donor.bloodType}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
