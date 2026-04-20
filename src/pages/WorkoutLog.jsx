import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useWorkout } from '../hooks/useWorkout';
import { toggleWorkout } from '../services/workoutService';
import DayDot from '../components/DayDot';

export default function WorkoutLog() {
  const { currentUser } = useAuth();
  const { workouts } = useWorkout(currentUser?.uid);
  const [details, setDetails] = useState('');
  
  const todayStr = new Date().toISOString().split('T')[0];
  const todayWorkout = workouts.find(w => w.date === todayStr);
  const isWorkedOutToday = !!todayWorkout;

  const last30Days = [];
  const now = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(now.getDate() - i);
    last30Days.push(d.toISOString().split('T')[0]);
  }

  let streak = 0;
  for (let i = last30Days.length - 1; i >= 0; i--) {
    const dStr = last30Days[i];
    if (workouts.find(w => w.date === dStr)) {
      streak++;
    } else {
      if (dStr === todayStr && !isWorkedOutToday) {
        continue;
      }
      break; 
    }
  }

  const handleToggle = async () => {
    await toggleWorkout(currentUser.uid, todayStr, details);
  };

  return (
    <>
      <h2 className="font-display text-4xl text-forest mb-12 border-b border-[#6B6560]/20 pb-6">Workout Log</h2>
      
      <div className="mb-16">
        <h3 className="font-body text-[#6B6560] text-sm uppercase tracking-widest mb-4">Current Streak</h3>
        <div className="font-display text-8xl text-amber tracking-tighter drop-shadow-sm">
          {streak}
        </div>
      </div>

      <div className="bg-white border-t-4 border-forest shadow-[0_2px_8px_rgba(0,0,0,0.08)] p-8 md:p-10 mb-16">
        <h3 className="font-display text-2xl text-forest mb-8">Today</h3>
        
        <div className="flex flex-col md:flex-row gap-6 items-end">
          <button 
             onClick={handleToggle}
             className={`px-10 py-4 font-body tracking-widest uppercase text-sm border-2 transition-colors flex-shrink-0 ${
               isWorkedOutToday 
                 ? 'bg-forest text-offwhite border-forest shadow-sm' 
                 : 'bg-transparent text-forest border-forest hover:bg-black/5'
             }`}
          >
            {isWorkedOutToday ? 'COMPLETED' : 'MARK WORKOUT'}
          </button>
          
          <div className="flex-1 w-full">
            <label className="block font-body text-xs text-[#6B6560] uppercase tracking-widest mb-2">What did you do? (Optional)</label>
            <input 
              type="text" 
              className="w-full border-b-2 border-[#6B6560]/30 bg-transparent py-3 font-body text-forest focus:outline-none focus:border-amber transition-colors"
              value={isWorkedOutToday ? (todayWorkout?.whatDidYouDo || '') : details}
              onChange={e => setDetails(e.target.value)}
              placeholder="e.g. 20 min run + pushups"
              disabled={isWorkedOutToday}
            />
          </div>
        </div>
      </div>

      <div>
         <h3 className="font-body text-[#6B6560] text-sm uppercase tracking-widest mb-6">Past 30 Days</h3>
         <div className="flex flex-wrap gap-2 max-w-sm">
           {last30Days.map(dStr => {
             const worked = workouts.find(w => w.date === dStr);
             return <DayDot key={dStr} isWorkedOut={!!worked} dateLabel={dStr} />
           })}
         </div>
      </div>
    </>
  );
}
