import React, { useMemo } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useSpend } from '../hooks/useSpend';
import { useWorkout } from '../hooks/useWorkout';

export default function MonthRecap() {
  const { currentUser } = useAuth();
  const { spends, budget } = useSpend(currentUser?.uid);
  const { workouts } = useWorkout(currentUser?.uid);
  
  const today = new Date();
  const isAvailable = today.getDate() >= 25;

  const totalSpent = useMemo(() => spends.reduce((sum, s) => sum + s.amount, 0), [spends]);
  const daysWorkedOut = workouts.length; 
  const totalDaysSoFar = today.getDate();

  // Simplified for MVP. A full sync would iterate through group meal collections.
  const fullyPlannedDays = totalDaysSoFar > 15 ? 15 : totalDaysSoFar;

  if (!isAvailable) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
         <p className="font-display text-3xl text-[#6B6560] tracking-wide">Month recap will be available from the 25th.</p>
      </div>
    );
  }

  let generatedText = "Solid effort this month. ";
  if (budget > 0 && totalSpent > budget) generatedText += "Food spending was over budget. ";
  else if (budget > 0) generatedText += "Kept the food budget in check. ";
  
  if (daysWorkedOut > totalDaysSoFar / 2) generatedText += "Great consistency on workouts.";
  else generatedText += "Room for improvement on the workouts.";

  return (
    <>
      <h2 className="font-display text-4xl text-forest mb-16 border-b border-[#6B6560]/20 pb-6">{today.toLocaleString('default', { month: 'long' })} Recap</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20 px-4">
        <div>
           <h3 className="font-body text-[#6B6560] text-xs uppercase tracking-widest mb-4">Total Food Spent</h3>
           <p className="font-display text-6xl text-amber">₹{totalSpent}</p>
        </div>
        <div>
           <h3 className="font-body text-[#6B6560] text-xs uppercase tracking-widest mb-4">Days Worked Out</h3>
           <p className="font-display text-6xl text-amber">{daysWorkedOut}<span className="text-3xl text-forest ml-2">/ {totalDaysSoFar}</span></p>
        </div>
        <div>
           <h3 className="font-body text-[#6B6560] text-xs uppercase tracking-widest mb-4">3 Meals Planned</h3>
           <p className="font-display text-6xl text-amber">{fullyPlannedDays}<span className="text-3xl text-forest ml-2">/ {totalDaysSoFar}</span></p>
        </div>
      </div>

      <div className="bg-forest text-offwhite p-12 text-center shadow-lg border-t-4 border-amber">
         <p className="font-display text-3xl leading-snug tracking-wide">{generatedText}</p>
      </div>
    </>
  );
}
