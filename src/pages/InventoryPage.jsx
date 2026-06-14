import React from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { Database, AlertTriangle, ArrowRightLeft, Info, HelpCircle } from 'lucide-react';

export default function InventoryPage() {
  const { inventory, setInventory } = useApp();
  const { t } = useLanguage();

  const handleOrder = (type) => {
    alert(`Transfer request sent to Central Blood Repositories for 10 units of ${type}.`);
    // Optimistically shift inventory level by +5 units to simulate progress
    setInventory(prev => prev.map(item => {
      if (item.bloodType === type) {
        const newLevel = Math.min(100, item.level + 15);
        let statusStr = "Optimal";
        let statusKeyStr = "optimal";
        let colorStr = "bg-emerald-500";
        if (newLevel < 20) {
          statusStr = "Critical Shortage";
          statusKeyStr = "critical";
          colorStr = "bg-red-600";
        } else if (newLevel <= 40) {
          statusStr = "Adequate";
          statusKeyStr = "adequate";
          colorStr = "bg-amber-500";
        }
        return { ...item, level: newLevel, status: statusStr, statusKey: statusKeyStr, color: colorStr };
      }
      return item;
    }));
  };

  // Check if there are any critical levels
  const criticalItems = inventory.filter(item => item.level < 20);

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-2">
            <Database className="w-8 h-8 text-brand-600" />
            {t('inventory.title')}
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">{t('inventory.subtitle')}</p>
        </div>
        
        {criticalItems.length > 0 && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-100 px-4 py-2 rounded-2xl text-red-800 font-bold text-xs animate-pulse">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <span>{t('inventory.shortageAlert')}</span>
          </div>
        )}
      </div>

      {/* Main Grid: Inventory Table vs Stock Level Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Table representation */}
        <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-bold">
                  <th className="py-3 px-4 text-start font-bold uppercase text-[10px] tracking-wider">{t('inventory.bloodType')}</th>
                  <th className="py-3 px-4 text-start font-bold uppercase text-[10px] tracking-wider">{t('inventory.stockLevel')}</th>
                  <th className="py-3 px-4 text-start font-bold uppercase text-[10px] tracking-wider">{t('inventory.status')}</th>
                  <th className="py-3 px-4 text-start font-bold uppercase text-[10px] tracking-wider">{t('inventory.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600 font-medium">
                {inventory.map((item) => (
                  <tr key={item.bloodType} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-4 font-black text-slate-800 text-base">{item.bloodType}</td>
                    
                    {/* Progress Bar level */}
                    <td className="py-4 px-4 w-1/3">
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] font-bold text-slate-500">
                          <span>{item.level} units</span>
                          <span>{item.level}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                          <div className={`h-full ${item.color}`} style={{ width: `${item.level}%` }}></div>
                        </div>
                      </div>
                    </td>

                    {/* Stock status badge */}
                    <td className="py-4 px-4">
                      <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${
                        item.level < 20 ? 'bg-red-50 text-red-700 border border-red-100' :
                        item.level <= 40 ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                        'bg-emerald-50 text-emerald-700 border border-emerald-100'
                      }`}>
                        {t(`inventory.${item.statusKey}`)}
                      </span>
                    </td>

                    {/* Request shift */}
                    <td className="py-4 px-4">
                      <button
                        onClick={() => handleOrder(item.bloodType)}
                        className={`text-xs font-bold py-1.5 px-3 rounded-lg border transition-all flex items-center gap-1 ${
                          item.level < 20 
                            ? 'bg-brand-600 border-brand-600 text-white shadow-sm hover:bg-brand-700' 
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <ArrowRightLeft className="w-3.5 h-3.5" />
                        {t('inventory.btnOrder')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Info Column */}
        <div className="lg:col-span-4 space-y-6">
          {/* Stock Metrics summary */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h2 className="font-bold text-slate-800 text-base flex items-center gap-1.5">
              <Info className="w-5 h-5 text-slate-400" />
              Stock Insights
            </h2>
            
            <div className="space-y-3.5 text-xs text-slate-600">
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span>Critical Group Shortages</span>
                <strong className="text-brand-600 font-extrabold">{criticalItems.length} groups</strong>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <span>Total Stored Volume</span>
                <strong className="text-slate-800 font-extrabold">345 units</strong>
              </div>
              <div className="flex justify-between pb-1">
                <span>Last Updated</span>
                <strong className="text-slate-800 font-extrabold">Just now (Auto Sync)</strong>
              </div>
            </div>
          </div>

          {/* Compatibility Help */}
          <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl space-y-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-heal-950/40 via-slate-900 to-slate-900 -z-10"></div>
            
            <h2 className="font-bold text-slate-200 text-sm flex items-center gap-1.5">
              <HelpCircle className="w-4.5 h-4.5 text-brand-400" />
              Donor Compatibility Helper
            </h2>

            <div className="space-y-3 text-[11px] leading-relaxed text-slate-300">
              <p>
                <strong className="text-brand-400 text-xs">O- Negative</strong> is the universal donor type. It can be transfused to any patient in critical emergency situations.
              </p>
              <p>
                <strong className="text-heal-400 text-xs">AB+ Positive</strong> is the universal recipient type. Patients with AB+ can safely receive blood of any type.
              </p>
              <p className="bg-slate-800 p-2.5 rounded-xl border border-slate-700/80">
                To manage critical shortages, dispatch alert notification protocols to compatible lists using the match visualizer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
