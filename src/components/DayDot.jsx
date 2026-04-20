import React from 'react';

export default function DayDot({ isWorkedOut, dateLabel }) {
  return (
    <div 
      title={dateLabel}
      className={`w-4 h-4 rounded-full inline-block ${isWorkedOut ? 'bg-forest' : 'bg-[#6B6560]/20'} m-1.5 transition-colors`}
    />
  );
}
