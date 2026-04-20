import React from 'react';
import { Trash2 } from 'lucide-react';

export default function SpendItem({ spend, onDelete }) {
  const dateStr = new Date(spend.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  
  return (
    <div className="flex justify-between items-center py-4 border-b border-[#6B6560]/20 font-body transition-colors hover:bg-black/5 px-2">
      <div>
        <h4 className="text-forest font-medium">{spend.label}</h4>
        <p className="text-xs text-[#6B6560] mt-1 uppercase tracking-widest">{dateStr}</p>
      </div>
      <div className="flex items-center">
        <span className="text-amber font-medium mr-6 text-lg">₹{spend.amount}</span>
        <button onClick={() => onDelete(spend.id)} className="text-[#6B6560] hover:text-[#C0392B] transition-colors p-2" aria-label="Delete">
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
