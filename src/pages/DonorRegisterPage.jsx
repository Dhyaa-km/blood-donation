import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { CheckCircle2, ShieldAlert } from 'lucide-react';

export default function DonorRegisterPage() {
  const { registerDonor } = useApp();
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    bloodType: '',
    location: '',
    weight: '',
    age: '',
    lastDonation: '',
    neverDonated: false,
    qTattoos: 'no',
    qTravel: 'no',
    qSurgery: 'no',
    qMedication: 'no',
    qFeelWell: 'yes',
    consent: false
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    let tempErrors = {};
    if (!formData.fullName.trim()) tempErrors.fullName = t('register.errName');
    
    // Email regex
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = t('register.errEmail');
    }
    
    if (!formData.phone.trim()) {
      tempErrors.phone = t('register.errPhone');
    }
    
    if (!formData.bloodType) tempErrors.bloodType = t('register.errBlood');
    if (!formData.location.trim()) tempErrors.location = t('register.errLocation');
    
    const weightNum = parseFloat(formData.weight);
    if (!formData.weight || isNaN(weightNum) || weightNum < 50) {
      tempErrors.weight = t('register.errWeight');
    }

    const ageNum = parseInt(formData.age);
    if (!formData.age || isNaN(ageNum) || ageNum < 18 || ageNum > 65) {
      tempErrors.age = t('register.errAge');
    }

    if (!formData.consent) tempErrors.consent = t('register.errConsent');

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      registerDonor(formData);
      setSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  if (success) {
    return (
      <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl border border-slate-100 shadow-xl text-center space-y-6 animate-fade-in py-12">
        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-500">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900">{t('register.successMsg')}</h2>
        <p className="text-slate-500 text-sm">
          Redirecting you to your donor profile dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 md:p-10 rounded-3xl border border-slate-100 shadow-xl space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">{t('register.title')}</h1>
        <p className="text-slate-500 text-sm mt-1">{t('register.subtitle')}</p>
      </div>

      {Object.keys(errors).length > 0 && (
        <div className="bg-brand-50 border border-brand-100 p-4 rounded-2xl flex gap-3 text-brand-800 text-sm">
          <ShieldAlert className="w-5 h-5 shrink-0" />
          <div>
            <p className="font-bold">{t('register.errorTitle')}</p>
            <ul className="list-disc list-inside mt-1 font-medium space-y-0.5">
              {Object.values(errors).map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Personal Details Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('register.fullName')} *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className={`w-full px-4 py-2.5 rounded-xl border ${errors.fullName ? 'border-brand-500 focus:ring-brand-200' : 'border-slate-200 focus:ring-heal-200'} focus:outline-none focus:ring-4 transition-all`}
              placeholder="e.g. Ahmed Ali"
            />
          </div>

          {/* Contact Phone */}
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('register.phone')} *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className={`w-full px-4 py-2.5 rounded-xl border ${errors.phone ? 'border-brand-500 focus:ring-brand-200' : 'border-slate-200 focus:ring-heal-200'} focus:outline-none focus:ring-4 transition-all`}
              placeholder="e.g. +212 612 345678"
            />
          </div>

          {/* Email Address */}
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('register.email')}</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`w-full px-4 py-2.5 rounded-xl border ${errors.email ? 'border-brand-500 focus:ring-brand-200' : 'border-slate-200 focus:ring-heal-200'} focus:outline-none focus:ring-4 transition-all`}
              placeholder="e.g. name@example.com"
            />
          </div>

          {/* Blood Type */}
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('register.bloodType')} *</label>
            <select
              name="bloodType"
              value={formData.bloodType}
              onChange={handleInputChange}
              className={`w-full px-4 py-2.5 rounded-xl border ${errors.bloodType ? 'border-brand-500 focus:ring-brand-200' : 'border-slate-200 focus:ring-heal-200'} focus:outline-none focus:ring-4 transition-all`}
            >
              <option value="">-- Select Blood Type --</option>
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

          {/* Location */}
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('register.location')} *</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              className={`w-full px-4 py-2.5 rounded-xl border ${errors.location ? 'border-brand-500 focus:ring-brand-200' : 'border-slate-200 focus:ring-heal-200'} focus:outline-none focus:ring-4 transition-all`}
              placeholder="e.g. Casablanca, Sector 2"
            />
          </div>

          {/* Last Donation */}
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('register.lastDonation')}</label>
            <input
              type="date"
              name="lastDonation"
              value={formData.lastDonation}
              onChange={handleInputChange}
              disabled={formData.neverDonated}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-heal-200 disabled:bg-slate-100 disabled:text-slate-400 transition-all"
            />
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-500 cursor-pointer mt-1">
              <input
                type="checkbox"
                name="neverDonated"
                checked={formData.neverDonated}
                onChange={(e) => {
                  setFormData(prev => ({
                    ...prev,
                    neverDonated: e.target.checked,
                    lastDonation: e.target.checked ? '' : prev.lastDonation
                  }));
                }}
                className="rounded border-slate-300 text-heal-600 focus:ring-heal-500"
              />
              {t('register.never')}
            </label>
          </div>

          {/* Weight */}
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('register.weight')} (kg) *</label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleInputChange}
              min="30"
              max="200"
              className={`w-full px-4 py-2.5 rounded-xl border ${errors.weight ? 'border-brand-500 focus:ring-brand-200' : 'border-slate-200 focus:ring-heal-200'} focus:outline-none focus:ring-4 transition-all`}
              placeholder="e.g. 70"
            />
          </div>

          {/* Age */}
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('register.age')} *</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleInputChange}
              min="10"
              max="100"
              className={`w-full px-4 py-2.5 rounded-xl border ${errors.age ? 'border-brand-500 focus:ring-brand-200' : 'border-slate-200 focus:ring-heal-200'} focus:outline-none focus:ring-4 transition-all`}
              placeholder="e.g. 25"
            />
          </div>
        </div>

        <hr className="border-slate-100" />

        {/* Health eligibility checklist */}
        <div className="space-y-5">
          <h2 className="text-lg font-bold text-slate-900 border-l-4 border-brand-500 pl-2 rtl:border-l-0 rtl:border-r-4 rtl:pr-2 rtl:pl-0">
            {t('register.healthTitle')}
          </h2>

          <div className="space-y-4">
            {/* Tattoos */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all gap-2">
              <span className="text-sm text-slate-700 font-medium">{t('register.qTattoos')}</span>
              <div className="flex gap-4">
                <label className="flex items-center gap-1.5 font-bold text-slate-700 text-sm cursor-pointer">
                  <input type="radio" name="qTattoos" value="yes" checked={formData.qTattoos === 'yes'} onChange={handleInputChange} className="text-heal-600 focus:ring-heal-500" />
                  Yes
                </label>
                <label className="flex items-center gap-1.5 font-bold text-slate-700 text-sm cursor-pointer">
                  <input type="radio" name="qTattoos" value="no" checked={formData.qTattoos === 'no'} onChange={handleInputChange} className="text-heal-600 focus:ring-heal-500" />
                  No
                </label>
              </div>
            </div>

            {/* Travel */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all gap-2">
              <span className="text-sm text-slate-700 font-medium">{t('register.qTravel')}</span>
              <div className="flex gap-4">
                <label className="flex items-center gap-1.5 font-bold text-slate-700 text-sm cursor-pointer">
                  <input type="radio" name="qTravel" value="yes" checked={formData.qTravel === 'yes'} onChange={handleInputChange} className="text-heal-600 focus:ring-heal-500" />
                  Yes
                </label>
                <label className="flex items-center gap-1.5 font-bold text-slate-700 text-sm cursor-pointer">
                  <input type="radio" name="qTravel" value="no" checked={formData.qTravel === 'no'} onChange={handleInputChange} className="text-heal-600 focus:ring-heal-500" />
                  No
                </label>
              </div>
            </div>

            {/* Surgery */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all gap-2">
              <span className="text-sm text-slate-700 font-medium">{t('register.qSurgery')}</span>
              <div className="flex gap-4">
                <label className="flex items-center gap-1.5 font-bold text-slate-700 text-sm cursor-pointer">
                  <input type="radio" name="qSurgery" value="yes" checked={formData.qSurgery === 'yes'} onChange={handleInputChange} className="text-heal-600 focus:ring-heal-500" />
                  Yes
                </label>
                <label className="flex items-center gap-1.5 font-bold text-slate-700 text-sm cursor-pointer">
                  <input type="radio" name="qSurgery" value="no" checked={formData.qSurgery === 'no'} onChange={handleInputChange} className="text-heal-600 focus:ring-heal-500" />
                  No
                </label>
              </div>
            </div>

            {/* Medication */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all gap-2">
              <span className="text-sm text-slate-700 font-medium">{t('register.qMedication')}</span>
              <div className="flex gap-4">
                <label className="flex items-center gap-1.5 font-bold text-slate-700 text-sm cursor-pointer">
                  <input type="radio" name="qMedication" value="yes" checked={formData.qMedication === 'yes'} onChange={handleInputChange} className="text-heal-600 focus:ring-heal-500" />
                  Yes
                </label>
                <label className="flex items-center gap-1.5 font-bold text-slate-700 text-sm cursor-pointer">
                  <input type="radio" name="qMedication" value="no" checked={formData.qMedication === 'no'} onChange={handleInputChange} className="text-heal-600 focus:ring-heal-500" />
                  No
                </label>
              </div>
            </div>

            {/* Feel Well */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all gap-2">
              <span className="text-sm text-slate-700 font-medium">{t('register.qFeelWell')}</span>
              <div className="flex gap-4">
                <label className="flex items-center gap-1.5 font-bold text-slate-700 text-sm cursor-pointer">
                  <input type="radio" name="qFeelWell" value="yes" checked={formData.qFeelWell === 'yes'} onChange={handleInputChange} className="text-heal-600 focus:ring-heal-500" />
                  Yes
                </label>
                <label className="flex items-center gap-1.5 font-bold text-slate-700 text-sm cursor-pointer">
                  <input type="radio" name="qFeelWell" value="no" checked={formData.qFeelWell === 'no'} onChange={handleInputChange} className="text-heal-600 focus:ring-heal-500" />
                  No
                </label>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-slate-100" />

        {/* Consent and Submit */}
        <div className="space-y-4">
          <label className="flex gap-3 text-sm text-slate-600 cursor-pointer font-medium select-none">
            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={handleInputChange}
              className="mt-0.5 rounded border-slate-300 text-heal-600 focus:ring-heal-500 h-4 w-4"
            />
            <span>{t('register.consent')} *</span>
          </label>

          <button
            type="submit"
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-brand-100 transition-all flex items-center justify-center gap-2"
          >
            {t('register.btnSubmit')}
          </button>
        </div>
      </form>
    </div>
  );
}
