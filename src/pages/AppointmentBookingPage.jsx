import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { Calendar, Clock, MapPin, BellRing, CheckCircle2, ChevronRight } from 'lucide-react';

export default function AppointmentBookingPage() {
  const { bookAppointment, setCurrentRole } = useApp();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [bookingData, setBookingData] = useState({
    center: 'Central Blood Bank Rabat',
    date: '',
    time: '',
    reminders: true
  });

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const timeSlots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM",
    "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!bookingData.date) {
      setError('Please select a date');
      return;
    }
    if (!bookingData.time) {
      setError('Please select a time slot');
      return;
    }

    setError('');
    bookAppointment(bookingData);
    setSuccess(true);

    setTimeout(() => {
      setCurrentRole('donor');
      navigate('/donor-dashboard');
    }, 2000);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 md:p-10 rounded-3xl border border-slate-100 shadow-xl space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <Calendar className="w-8 h-8 text-heal-500" />
          {t('booking.title')}
        </h1>
        <p className="text-slate-500 text-sm mt-1">{t('booking.subtitle')}</p>
      </div>

      {success ? (
        <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-3xl text-center space-y-4 py-10 animate-fade-in">
          <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-emerald-950">{t('booking.successMsg')}</h2>
            <p className="text-emerald-700 text-sm font-semibold">{t('booking.details')}</p>
          </div>
          
          <div className="max-w-md mx-auto bg-white p-4 rounded-2xl border border-emerald-100 text-xs text-slate-600 space-y-2 text-start">
            <p className="flex justify-between border-b border-slate-100 pb-1.5">
              <span>{t('booking.center')}</span>
              <strong className="text-slate-800">{bookingData.center}</strong>
            </p>
            <p className="flex justify-between border-b border-slate-100 pb-1.5">
              <span>{t('booking.date')}</span>
              <strong className="text-slate-800">{bookingData.date}</strong>
            </p>
            <p className="flex justify-between">
              <span>{t('booking.time')}</span>
              <strong className="text-slate-800">{bookingData.time}</strong>
            </p>
          </div>
          <p className="text-emerald-700 text-xs font-semibold">Redirecting to Donor Dashboard...</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <p className="text-xs font-bold bg-brand-50 text-brand-600 p-3 rounded-xl border border-brand-100">
              {error}
            </p>
          )}

          {/* Donation Center Selection */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-slate-400" />
              {t('booking.selectCenter')}
            </label>
            <select
              value={bookingData.center}
              onChange={(e) => setBookingData(prev => ({ ...prev, center: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-heal-200 transition-all font-semibold text-sm"
            >
              <option value="Central Blood Bank Rabat">Central Blood Bank Rabat (Sector 4)</option>
              <option value="Casablanca General Clinic">Casablanca General Clinic (Center)</option>
              <option value="Marrakech Blood Repository">Marrakech Blood Repository (Medina)</option>
              <option value="Fes Clinic Station">Fes Clinic Station (Fes Al Bali)</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Date Selection */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-slate-400" />
                {t('booking.selectDate')}
              </label>
              <input
                type="date"
                value={bookingData.date}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setBookingData(prev => ({ ...prev, date: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-heal-200 transition-all font-semibold text-sm"
              />
            </div>

            {/* Reminders Toggle */}
            <div className="space-y-2 flex flex-col justify-end">
              <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center gap-3">
                <input
                  type="checkbox"
                  id="reminders"
                  checked={bookingData.reminders}
                  onChange={(e) => setBookingData(prev => ({ ...prev, reminders: e.target.checked }))}
                  className="rounded border-slate-300 text-heal-600 focus:ring-heal-500 h-4.5 w-4.5"
                />
                <label htmlFor="reminders" className="text-xs font-semibold text-slate-600 cursor-pointer flex items-center gap-1">
                  <BellRing className="w-4.5 h-4.5 text-heal-500 animate-swing" />
                  {t('booking.reminders')}
                </label>
              </div>
            </div>
          </div>

          {/* Time Slot Picker Grid */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-400" />
              {t('booking.selectSlot')}
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setBookingData(prev => ({ ...prev, time: slot }))}
                  className={`py-2 px-1 text-xs font-bold rounded-xl border transition-all ${
                    bookingData.time === slot
                      ? 'bg-heal-600 border-heal-600 text-white shadow-md shadow-heal-100'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-brand-100 transition-all flex items-center justify-center gap-1.5"
          >
            {t('booking.btnBook')}
            <ChevronRight className="w-5 h-5" />
          </button>
        </form>
      )}
    </div>
  );
}
