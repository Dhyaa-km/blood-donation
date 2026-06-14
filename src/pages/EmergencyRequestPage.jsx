import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function EmergencyRequestPage() {
  const { createEmergencyRequest, setCurrentRole } = useApp();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    patientName: '',
    hospitalName: '',
    location: '',
    bloodType: '',
    urgency: 'immediate',
    contactPhone: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    let tempErrors = {};
    if (!formData.hospitalName.trim()) tempErrors.hospitalName = "Hospital name is required";
    if (!formData.location.trim()) tempErrors.location = "Hospital location is required";
    if (!formData.bloodType) tempErrors.bloodType = "Please select the required blood type";
    if (!formData.contactPhone.trim()) tempErrors.contactPhone = "Contact phone is required";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      createEmergencyRequest(formData);
      setSuccess(true);
      
      // Auto toggle current role to Hospital to inspect dashboard easily
      setTimeout(() => {
        setCurrentRole('hospital');
        navigate('/hospital-dashboard');
      }, 1500);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-xl space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <AlertTriangle className="w-8 h-8 text-brand-600 animate-pulse" />
          {t('request.title')}
        </h1>
        <p className="text-slate-500 text-sm mt-1">{t('request.subtitle')}</p>
      </div>

      {success ? (
        <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl text-center space-y-3 py-8 animate-fade-in">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-emerald-900">{t('request.successMsg')}</h2>
          <p className="text-emerald-700 text-xs font-semibold">Redirecting to Hospital Dashboard to monitor matches...</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Patient details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">{t('request.patientName')}</label>
              <input
                type="text"
                name="patientName"
                value={formData.patientName}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-heal-200 transition-all text-sm"
                placeholder="e.g. Fatima Zahra (or Leave Empty)"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">{t('request.bloodTypeNeeded')} *</label>
              <select
                name="bloodType"
                value={formData.bloodType}
                onChange={handleInputChange}
                className={`w-full px-4 py-2.5 rounded-xl border ${errors.bloodType ? 'border-brand-500' : 'border-slate-200'} focus:outline-none focus:ring-4 focus:ring-heal-200 transition-all text-sm`}
              >
                <option value="">-- Choose Blood Group --</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">{t('request.hospitalName')} *</label>
              <input
                type="text"
                name="hospitalName"
                value={formData.hospitalName}
                onChange={handleInputChange}
                className={`w-full px-4 py-2.5 rounded-xl border ${errors.hospitalName ? 'border-brand-500' : 'border-slate-200'} focus:outline-none focus:ring-4 focus:ring-heal-200 transition-all text-sm`}
                placeholder="e.g. Central University Hospital"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">{t('request.location')} *</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className={`w-full px-4 py-2.5 rounded-xl border ${errors.location ? 'border-brand-500' : 'border-slate-200'} focus:outline-none focus:ring-4 focus:ring-heal-200 transition-all text-sm`}
                placeholder="e.g. Rabat, Sector 4"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">{t('request.urgency')} *</label>
              <select
                name="urgency"
                value={formData.urgency}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-heal-200 transition-all text-sm"
              >
                <option value="immediate">{t('request.urgImmediate')}</option>
                <option value="24h">{t('request.urg24h')}</option>
                <option value="scheduled">{t('request.urgScheduled')}</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700">{t('request.contactPhone')} *</label>
              <input
                type="tel"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleInputChange}
                className={`w-full px-4 py-2.5 rounded-xl border ${errors.contactPhone ? 'border-brand-500' : 'border-slate-200'} focus:outline-none focus:ring-4 focus:ring-heal-200 transition-all text-sm`}
                placeholder="e.g. +212 699 887766"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('request.notes')}</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows="3"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-heal-200 transition-all text-sm"
              placeholder="e.g. Patient in ER room 3B, family requests O- donors to bring ID cards..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-brand-100 transition-all flex items-center justify-center gap-2"
          >
            {t('request.btnSubmit')}
          </button>
        </form>
      )}
    </div>
  );
}
