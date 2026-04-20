import React from 'react';

export default function AnchorRow({ label, time, isLast }) {
  return (
    <div className="flex mb-8 relative">
      {/* Line connecting the dots */}
      {!isLast && (
        <div className="absolute left-[7px] top-6 bottom-[-40px] w-0.5 bg-forest/20"></div>
      )}
      
      {/* The Dot */}
      <div className="w-4 h-4 rounded-full bg-amber shrink-0 mt-1.5 z-10 ml-0.5"></div>
      
      {/* Content */}
      <div className="ml-8 flex-1 bg-white p-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border-l-4 border-forest">
        <div className="flex justify-between items-baseline">
          <h4 className="font-display text-xl text-forest">{label}</h4>
          <span className="font-body text-sm text-[#6B6560] tracking-widest">{time}</span>
        </div>
      </div>
    </div>
  );
}
