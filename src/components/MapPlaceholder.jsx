import React from 'react';
import { MapPin, Heart, ShieldAlert } from 'lucide-react';

export default function MapPlaceholder({ requestLocation, donorList, radius }) {
  // Mock coordinate placements based on a 100x100 grid for visualization
  // Let's assume request is at center (50, 50)
  // We place donors at pseudo-random positions around center based on their distance
  return (
    <div className="relative w-full h-[400px] bg-slate-100 rounded-2xl border border-slate-200 overflow-hidden shadow-inner flex items-center justify-center">
      {/* Map Grid Pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

      {/* Hospital / Request Location marker (Center) */}
      <div className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
        {/* Pulsing radius circle */}
        <div 
          className="absolute rounded-full border-2 border-brand-500/30 bg-brand-500/5 transition-all duration-300 animate-pulse pointer-events-none"
          style={{
            width: `${Math.min(radius * 12 + 60, 350)}px`,
            height: `${Math.min(radius * 12 + 60, 350)}px`
          }}
        ></div>
        
        {/* Hospital pin */}
        <div className="relative bg-brand-600 text-white p-2.5 rounded-full shadow-lg border-2 border-white animate-bounce">
          <ShieldAlert className="w-6 h-6 animate-heartbeat text-white" />
        </div>
        <span className="mt-1 bg-brand-700 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow max-w-[150px] text-center truncate">
          {requestLocation || 'Central Hospital'}
        </span>
      </div>

      {/* Nearby Donors Map Markers */}
      {donorList.map((donor, idx) => {
        // Generate pseudo-coordinates around center (50, 50)
        // Ahmed Ali (O-) dist 2.4km, Marc (O-) dist 12.3km, etc.
        // We will assign deterministic coordinates based on index or name
        const angle = (idx * 135 + 45) * (Math.PI / 180);
        // Distances scaled: 2km -> 30px, 15km -> 140px
        const maxDist = 20;
        const normalizedDist = Math.max(10, Math.min(donor.distance / maxDist * 130 + 35, 140));
        
        const leftOffset = 50 + (Math.cos(angle) * normalizedDist / 4); // in %
        const topOffset = 50 + (Math.sin(angle) * normalizedDist / 4.5); // in %

        const inRadius = donor.distance <= radius;

        if (!inRadius) return null;

        return (
          <div 
            key={donor.id}
            className="absolute z-10 transition-all duration-500 flex flex-col items-center group cursor-pointer"
            style={{
              left: `${leftOffset}%`,
              top: `${topOffset}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            {/* Donor Pin */}
            <div className={`p-1.5 rounded-full border-2 border-white shadow-md transition-transform duration-300 group-hover:scale-110 ${
              donor.statusKey === 'responseArrived' ? 'bg-emerald-500 text-white' : 
              donor.statusKey === 'responseAccepted' ? 'bg-heal-500 text-white' : 'bg-slate-500 text-white'
            }`}>
              <Heart className="w-4 h-4 fill-current" />
            </div>

            {/* Popup details on Hover */}
            <div className="absolute bottom-8 scale-0 group-hover:scale-100 transition-transform duration-200 bg-slate-900/95 text-white text-xs rounded-lg p-2 shadow-xl border border-slate-700 whitespace-nowrap z-30 pointer-events-none">
              <p className="font-semibold">{donor.name}</p>
              <div className="flex gap-2 text-[10px] text-slate-300 justify-between items-center mt-1">
                <span>Type: <strong className="text-brand-400">{donor.bloodType}</strong></span>
                <span>•</span>
                <span>{donor.distance} km away</span>
              </div>
              <p className={`text-[10px] font-bold mt-1 ${
                donor.statusKey === 'responseArrived' ? 'text-emerald-400' : 
                donor.statusKey === 'responseAccepted' ? 'text-sky-300' : 'text-slate-400'
              }`}>{donor.status}</p>
            </div>
            
            <span className="mt-0.5 bg-white text-slate-800 text-[9px] font-semibold px-1 rounded shadow-sm border border-slate-200">
              {donor.name.split(' ')[0]} ({donor.bloodType})
            </span>
          </div>
        );
      })}

      {/* Map Info Legend */}
      <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-xl shadow border border-slate-200/80 text-[10px] space-y-1 text-slate-700 z-10">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-600 block"></span>
          <span>Emergency Request Point</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-heal-500 block"></span>
          <span>En Route Donor</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 block"></span>
          <span>Arrived / Donating</span>
        </div>
      </div>

      <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm px-3 py-1.5 rounded-full text-white text-[11px] font-medium z-10">
        Radius filter: <span className="text-brand-400 font-bold">{radius} km</span>
      </div>
    </div>
  );
}
