import React from 'react';

export default function InsightCard({ insight }) {
  return (
    <div style={{ animation: 'fadeIn 0.4s ease' }} className="bg-white border-l-4 border-amber shadow-[0_2px_8px_rgba(0,0,0,0.08)] px-6 py-4 flex items-start gap-4 mb-3">
      <div className="w-2 h-2 rounded-full bg-amber mt-1.5 shrink-0" />
      <p className="font-body text-forest text-[0.95rem] leading-relaxed">{insight}</p>
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
}