import React from 'react';

export default function MealSlotCard({ type, decision, onUpdate, isEditable }) {
  return (
    <div className="bg-white border-t-4 border-forest shadow-[0_2px_8px_rgba(0,0,0,0.08)] p-6 mb-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-display text-2xl text-forest">{type}</h3>
      </div>
      
      {decision ? (
        <div className="font-body">
          <p className="text-lg text-forest mb-1">
            <span className="text-[#6B6560] mr-2">Location:</span> 
            {decision.location}
          </p>
          {decision.location === 'Eating Out' && decision.budget > 0 && (
            <p className="text-lg text-amber">
              <span className="text-[#6B6560] mr-2 text-base">Budget Cap:</span> 
              ₹{decision.budget} / person
            </p>
          )}
        </div>
      ) : (
        <div className="text-[#6B6560] font-body italic mb-4">Not decided yet.</div>
      )}

      {isEditable && (
        <button 
          onClick={onUpdate}
          className="mt-4 border border-forest text-forest px-4 py-2 font-body text-sm uppercase tracking-widest hover:bg-forest hover:text-offwhite transition-colors"
        >
          {decision ? 'Update' : 'Set Meal'}
        </button>
      )}
    </div>
  );
}
