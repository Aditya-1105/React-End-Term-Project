import React, { useState } from 'react';
import MealSlotCard from '../components/MealSlotCard';
import { useGroup } from '../hooks/useGroup';
import { useAuth } from '../hooks/useAuth';
import { MEAL_TYPES, MEAL_LOCATIONS } from '../constants/mealTypes';
import { createGroup, joinGroup, setMealDecision } from '../services/groupService';
import { logSpend } from '../services/spendService';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../services/firebase';

export default function MealPlanner() {
  const { currentUser } = useAuth();
  const { groupCode, todaysMeals } = useGroup();
  const [inviteCode, setInviteCode] = useState('');
  const [error, setError] = useState(null);

  const handleCreate = async () => {
    try {
      const userSnap = await getDoc(doc(db, 'users', currentUser.uid));
      const name = userSnap.data()?.name || currentUser.displayName || 'Member';
      await createGroup(currentUser.uid, name);
    } catch (e) {
      setError(e.message);
    }
  };

  const handleJoin = async () => {
    if (inviteCode.length === 6) {
      try {
        const userSnap = await getDoc(doc(db, 'users', currentUser.uid));
        const name = userSnap.data()?.name || currentUser.displayName || 'Member';
        await joinGroup(currentUser.uid, name, inviteCode);
      } catch (e) {
        setError(e.message);
      }
    }
  };

  if (!groupCode) {
    return (
      <div className="max-w-md mt-12 bg-white p-10 border-t-4 border-forest shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
        <h2 className="font-display text-3xl text-forest mb-8">Group Meal Planner</h2>
        <p className="font-body text-[#6B6560] mb-8 leading-relaxed">
          Create a group to share daily meal plans with your hostel mates, or join an existing group using a 6-character code.
        </p>
        {error && <p className="text-[#C0392B] mb-4 font-body text-sm">{error}</p>}

        <button onClick={handleCreate} className="w-full bg-forest text-offwhite py-4 font-body tracking-widest uppercase text-sm hover:bg-forest/90 mb-8 transition-colors">
          Create New Group
        </button>

        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="6-CHAR CODE"
            maxLength={6}
            className="flex-1 border-b-2 border-[#6B6560]/30 bg-transparent py-2 font-body text-forest uppercase tracking-widest focus:outline-none focus:border-amber transition-colors"
            value={inviteCode}
            onChange={e => setInviteCode(e.target.value)}
          />
          <button onClick={handleJoin} className="bg-white text-forest border border-forest px-6 py-2 font-body tracking-widest uppercase text-sm hover:bg-black/5 transition-colors pb-safe">
            Join
          </button>
        </div>
      </div>
    );
  }

  let estimatedSpend = 0;
  if (todaysMeals) {
    Object.values(todaysMeals).forEach(m => {
      if (m.location === 'Eating Out' && m.budget) estimatedSpend += Number(m.budget);
    });
  }

  const handleUpdateMeal = (type) => {
    const loc = window.prompt(`Location for ${type} (Mess, Canteen, Eating Out)?`, 'Mess');
    if (!MEAL_LOCATIONS.includes(loc)) return;

    let budget = 0;
    if (loc === 'Eating Out') {
      budget = window.prompt(`Budget per person?`, '100');
    }

    const todayStr = new Date().toISOString().split('T')[0];
    setMealDecision(groupCode, todayStr, type, loc, budget);

    if (loc === 'Eating Out' && Number(budget) > 0) {
      logSpend(currentUser.uid, budget, `Group Meal: ${type} Eating Out`);
    }
  };

  return (
    <>
      <div className="flex justify-between items-baseline mb-12 border-b border-[#6B6560]/20 pb-4">
        <h2 className="font-display text-4xl text-forest">Group Plan</h2>
        <p className="font-body text-sm text-[#6B6560] tracking-widest">CODE: <span className="text-amber font-bold text-lg select-all ml-2">{groupCode}</span></p>
      </div>

      {estimatedSpend > 0 && (
        <div className="bg-white border-l-4 border-amber shadow-sm p-6 mb-10 font-body text-forest flex justify-between items-center">
          <span className="uppercase tracking-widest text-[#6B6560] text-sm">Estimated Spend Today:</span>
          <span className="font-display text-3xl text-amber">₹{estimatedSpend}</span>
        </div>
      )}

      <div>
        {MEAL_TYPES.map(type => (
          <MealSlotCard
            key={type}
            type={type}
            decision={todaysMeals?.[type]}
            onUpdate={() => handleUpdateMeal(type)}
            isEditable={true}
          />
        ))}
      </div>
    </>
  );
}