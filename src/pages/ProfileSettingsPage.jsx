import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { User, Save, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProfileSettingsPage() {
  const { donorProfile, updateDonorProfile } = useApp();
  const { t } = useLanguage();

  const [form, setForm] = useState({
    name: donorProfile?.name || '',
    email: donorProfile?.email || '',
    phone: donorProfile?.phone || '',
    location: donorProfile?.location || '',
    weight: donorProfile?.weight || '',
    age: donorProfile?.age || '',
    qTattoos: 'no',
    qTravel: 'no',
    qSurgery: 'no',
    qMedication: 'no',
    qFeelWell: 'yes',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = t('register.errName');
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) errs.email = t('register.errEmail');
    if (!form.phone.trim()) errs.phone = t('register.errPhone');
    if (!form.location.trim()) errs.location = t('register.errLocation');
    const w = parseFloat(form.weight);
    if (!form.weight || isNaN(w) || w < 50) errs.weight = t('register.errWeight');
    const a = parseInt(form.age);
    if (!form.age || isNaN(a) || a < 18 || a > 65) errs.age = t('register.errAge');
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Recalculate eligibility
    const isEligible = parseInt(form.age) >= 18 && parseInt(form.age) <= 65 &&
      parseFloat(form.weight) >= 50 &&
      form.qTattoos === 'no' && form.qSurgery === 'no' && form.qFeelWell === 'yes';

    const nextDate = isEligible ? 'Eligible Now' : new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    updateDonorProfile({
      name: form.name,
      email: form.email,
      phone: form.phone,
      location: form.location,
      weight: parseFloat(form.weight),
      age: parseInt(form.age),
      eligibility: { eligible: isEligible, nextEligibleDate: nextDate },
    });

    toast.success(t('profile.savedSuccess'));
  };

  if (!donorProfile) {
    return (
      <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl border border-slate-100 shadow-xl text-center space-y-4 py-12">
        <User className="w-12 h-12 text-slate-300 mx-auto" />
        <h2 className="text-xl font-bold text-slate-800">{t('profile.noProfile')}</h2>
        <p className="text-slate-500 text-sm">{t('profile.noProfileDesc')}</p>
      </div>
    );
  }

  const inputClass = (field) =>
    `w-full px-4 py-2.5 rounded-xl border ${errors[field] ? 'border-brand-500 focus:ring-brand-200' : 'border-slate-200 focus:ring-heal-200'} focus:outline-none focus:ring-4 transition-all`;

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 md:p-10 rounded-3xl border border-slate-100 shadow-xl space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <User className="w-8 h-8 text-heal-500" />
          {t('profile.title')}
        </h1>
        <p className="text-slate-500 text-sm mt-1">{t('profile.subtitle')}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('register.fullName')} *</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} className={inputClass('name')} />
            {errors.name && <p className="text-xs text-brand-600 font-semibold">{errors.name}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('register.email')}</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} className={inputClass('email')} />
            {errors.email && <p className="text-xs text-brand-600 font-semibold">{errors.email}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('register.phone')} *</label>
            <input type="tel" name="phone" value={form.phone} onChange={handleChange} className={inputClass('phone')} />
            {errors.phone && <p className="text-xs text-brand-600 font-semibold">{errors.phone}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('register.location')} *</label>
            <input type="text" name="location" value={form.location} onChange={handleChange} className={inputClass('location')} />
            {errors.location && <p className="text-xs text-brand-600 font-semibold">{errors.location}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('register.weight')} *</label>
            <input type="number" name="weight" value={form.weight} onChange={handleChange} min="30" max="200" className={inputClass('weight')} />
            {errors.weight && <p className="text-xs text-brand-600 font-semibold">{errors.weight}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-slate-700">{t('register.age')} *</label>
            <input type="number" name="age" value={form.age} onChange={handleChange} min="10" max="100" className={inputClass('age')} />
            {errors.age && <p className="text-xs text-brand-600 font-semibold">{errors.age}</p>}
          </div>
        </div>

        <hr className="border-slate-100" />

        {/* Health questionnaire */}
        <div className="space-y-5">
          <h2 className="text-lg font-bold text-slate-900 border-l-4 border-brand-500 pl-2 rtl:border-l-0 rtl:border-r-4 rtl:pr-2 rtl:pl-0">
            {t('register.healthTitle')}
          </h2>
          {[
            { key: 'qTattoos', label: t('register.qTattoos') },
            { key: 'qTravel', label: t('register.qTravel') },
            { key: 'qSurgery', label: t('register.qSurgery') },
            { key: 'qMedication', label: t('register.qMedication') },
            { key: 'qFeelWell', label: t('register.qFeelWell') },
          ].map((q) => (
            <div key={q.key} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all gap-2">
              <span className="text-sm text-slate-700 font-medium">{q.label}</span>
              <div className="flex gap-4">
                <label className="flex items-center gap-1.5 font-bold text-slate-700 text-sm cursor-pointer">
                  <input type="radio" name={q.key} value="yes" checked={form[q.key] === 'yes'} onChange={handleChange} className="text-heal-600 focus:ring-heal-500" />
                  {t('profile.yes')}
                </label>
                <label className="flex items-center gap-1.5 font-bold text-slate-700 text-sm cursor-pointer">
                  <input type="radio" name={q.key} value="no" checked={form[q.key] === 'no'} onChange={handleChange} className="text-heal-600 focus:ring-heal-500" />
                  {t('profile.no')}
                </label>
              </div>
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-brand-100 transition-all flex items-center justify-center gap-2"
        >
          <Save className="w-4.5 h-4.5" />
          {t('profile.saveBtn')}
        </button>
      </form>
    </div>
  );
}
