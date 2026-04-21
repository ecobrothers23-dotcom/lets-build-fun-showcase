import React from 'react';
import { useStore } from '../hooks/useStore';
import { Volume2, VolumeX, Crosshair } from 'lucide-react';

export const UI = () => {
  const { fuel, health, isMuted, toggleMute } = useStore();

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6">
      {/* HUD TOP */}
      <div className="flex justify-between items-start pointer-events-auto">
        <div className="bg-black/50 p-4 rounded-xl border border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-32 h-4 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-red-500 transition-all duration-300" 
                style={{ width: `${health}%` }}
              />
            </div>
            <span className="text-white font-bold">HP</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-32 h-4 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-400 transition-all duration-100" 
                style={{ width: `${fuel}%` }}
              />
            </div>
            <span className="text-white font-bold">JET</span>
          </div>
        </div>

        <button 
          onClick={toggleMute}
          className="p-3 bg-black/50 rounded-full border border-white/10 hover:bg-white/10 transition-colors"
        >
          {isMuted ? <VolumeX className="text-white" /> : <Volume2 className="text-white" />}
        </button>
      </div>

      {/* Crosshair */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-50">
        <Crosshair className="text-white w-8 h-8" />
      </div>

      {/* HUD BOTTOM */}
      <div className="flex flex-col items-center">
        <p className="text-white/40 text-xs mb-2">WASD MOVE • SPACE FLY • CLICK SHOOT</p>
      </div>

      {/* MOBILE CONTROLS (SIMULATED FOR UI REQ) */}
      <div className="md:hidden flex justify-between items-end pointer-events-auto pb-10">
         <div className="w-24 h-24 bg-white/10 rounded-full border border-white/20 flex items-center justify-center">
            <div className="w-10 h-10 bg-white/20 rounded-full" />
         </div>
         <div className="flex flex-col gap-4">
            <button className="w-20 h-20 bg-blue-500/50 rounded-full border border-white/20 flex items-center justify-center font-bold text-white">FLY</button>
            <button className="w-20 h-20 bg-red-500/50 rounded-full border border-white/20 flex items-center justify-center font-bold text-white">FIRE</button>
         </div>
      </div>
    </div>
  );
};