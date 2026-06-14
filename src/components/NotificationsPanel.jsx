import React from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { Bell, CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

export default function NotificationsPanel({ isOpen, onClose }) {
  const { notifications, markAllNotificationsAsRead } = useApp();
  const { t, dir } = useLanguage();

  if (!isOpen) return null;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className={`fixed inset-y-0 ${dir === 'rtl' ? 'left-0' : 'right-0'} z-50 w-full max-w-md bg-white shadow-2xl flex flex-col border-l border-slate-100 animate-slide-in`}>
      {/* Header */}
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-brand-600" />
          <h2 className="font-semibold text-lg text-slate-800">{t('notifications.title')}</h2>
          {unreadCount > 0 && (
            <span className="bg-brand-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
              {unreadCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button 
              onClick={markAllNotificationsAsRead}
              className="text-xs text-heal-600 hover:text-heal-700 font-medium hover:underline"
            >
              {t('notifications.markRead')}
            </button>
          )}
          <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-200 text-slate-500 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-slate-400">
            <Bell className="w-12 h-12 stroke-[1.5] mb-2" />
            <p className="text-sm">{t('notifications.noNotifications')}</p>
          </div>
        ) : (
          notifications.map((notif) => (
            <div 
              key={notif.id} 
              className={`p-3 rounded-xl border transition-all ${
                notif.read ? 'bg-white border-slate-100 text-slate-600' : 'bg-brand-50/50 border-brand-100 text-slate-800 font-medium'
              }`}
            >
              <div className="flex gap-3">
                <div className="mt-0.5">
                  {notif.type === 'urgent' && <AlertTriangle className="w-5 h-5 text-brand-600 animate-pulse" />}
                  {notif.type === 'booking' && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                  {notif.type === 'system' && <Info className="w-5 h-5 text-heal-600" />}
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm leading-relaxed">
                    {notif.type === 'urgent' && t('notifications.urgentAlert', { type: notif.bloodType, hospital: notif.hospital })}
                    {notif.type === 'booking' && t('notifications.bookingConfirm', { date: notif.date, time: notif.time })}
                    {notif.type === 'system' && notif.message}
                  </p>
                  <span className="text-[11px] text-slate-400 block">
                    {notif.date || 'Just now'}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
