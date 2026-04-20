import React from 'react';

export default function StatCard({ label, value, type = "normal" }) {
  // type can be 'normal', 'warning', 'success'
  let valueColor = 'text-amber';
  if (type === 'warning') valueColor = 'text-[#C0392B]';
  if (type === 'success') valueColor = 'text-forest';

  return (
    <div className="bg-offwhite border-t-4 border-forest shadow-[0_2px_8px_rgba(0,0,0,0.08)] p-6 flex flex-col h-full bg-white">
      <h3 className="font-body text-[#6B6560] text-sm uppercase tracking-widest mb-4">{label}</h3>
      <div className={`font-display text-4xl tracking-tight ${valueColor} mt-auto`}>
        {value}
      </div>
    </div>
  );
}
