import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useSpend } from '../hooks/useSpend';
import { setMonthlyBudget, logSpend, deleteSpend } from '../services/spendService';
import SpendItem from '../components/SpendItem';

export default function SpendTracker() {
  const { currentUser } = useAuth();
  const { budget, spends, loading } = useSpend(currentUser?.uid);
  const [newBudget, setNewBudget] = useState('');
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [amount, setAmount] = useState('');
  const [label, setLabel] = useState('');

  const totalSpent = spends.reduce((sum, s) => sum + s.amount, 0);
  const isBudgetWarning = budget > 0 && totalSpent >= budget * 0.8;

  const handleSetBudget = async (e) => {
    e.preventDefault();
    if (newBudget) {
      await setMonthlyBudget(currentUser.uid, Number(newBudget));
      setNewBudget('');
      setIsEditingBudget(false);
    }
  };

  const handleAddSpend = async (e) => {
    e.preventDefault();
    if (amount && label) {
      await logSpend(currentUser.uid, amount, label);
      setAmount('');
      setLabel('');
    }
  };

  if (loading) return null;

  return (
    <>
      <h2 className="font-display text-4xl text-forest mb-12 border-b border-[#6B6560]/20 pb-4">Spend Tracker</h2>
      
      <div className="mb-16">
        <div className="flex flex-col md:flex-row md:items-baseline mb-4 gap-4 md:gap-0">
           <span className={`font-display text-7xl tracking-tight mr-6 ${isBudgetWarning ? 'text-[#C0392B]' : 'text-amber'}`}>₹{totalSpent}</span>
           <div className="flex items-center gap-3">
             <span className="font-body text-[#6B6560] text-lg uppercase tracking-widest">spent of ₹{budget || 0}</span>
             {budget > 0 && !isEditingBudget && (
               <button 
                 onClick={() => { setIsEditingBudget(true); setNewBudget(budget); }}
                 className="text-xs font-body uppercase tracking-widest text-forest border border-forest px-3 py-1 hover:bg-forest hover:text-offwhite transition-colors"
               >
                 Edit
               </button>
             )}
           </div>
        </div>
        
        {(!budget || budget === 0 || isEditingBudget) && (
          <form onSubmit={handleSetBudget} className="mt-8 flex flex-col md:flex-row items-start md:items-center gap-4 max-w-lg bg-white p-6 shadow-sm border-l-4 border-forest">
            <input 
              type="number" 
              placeholder="Set Monthly Budget"
              className="flex-1 w-full border-b-2 border-[#6B6560]/20 bg-transparent py-2 font-body text-forest focus:outline-none focus:border-amber transition-colors"
              value={newBudget}
              onChange={e => setNewBudget(e.target.value)}
              autoFocus={isEditingBudget}
            />
             <div className="flex gap-2 w-full md:w-auto mt-4 md:mt-0">
               <button type="submit" className="flex-1 md:flex-none bg-forest text-offwhite px-8 py-2 font-body tracking-widest uppercase text-sm hover:bg-forest/90 transition-colors">
                 Save
               </button>
               {isEditingBudget && (
                 <button 
                   type="button" 
                   onClick={() => setIsEditingBudget(false)}
                   className="flex-1 md:flex-none bg-transparent text-[#6B6560] border border-[#6B6560]/30 px-6 py-2 font-body tracking-widest uppercase text-sm hover:bg-[#6B6560]/10 transition-colors"
                 >
                   Cancel
                 </button>
               )}
             </div>
          </form>
        )}
      </div>

      <div className="bg-white border-t-4 border-forest shadow-[0_2px_8px_rgba(0,0,0,0.08)] p-8 md:p-10">
        <h3 className="font-display text-2xl text-forest mb-8">Log an Expense</h3>
        <form onSubmit={handleAddSpend} className="flex flex-col md:flex-row gap-8 items-end mb-12">
          <div className="flex-1 w-full">
            <label className="block font-body text-xs text-[#6B6560] uppercase tracking-widest mb-2">Label</label>
            <input 
              type="text" 
              required
              className="w-full border-b-2 border-[#6B6560]/30 bg-transparent py-2 font-body text-forest focus:outline-none focus:border-amber transition-colors"
              value={label}
              onChange={e => setLabel(e.target.value)}
              placeholder="e.g. Canteen lunch"
            />
          </div>
          <div className="w-full md:w-32">
            <label className="block font-body text-xs text-[#6B6560] uppercase tracking-widest mb-2">Amount</label>
            <input 
              type="number" 
              required
              className="w-full border-b-2 border-[#6B6560]/30 bg-transparent py-2 font-body text-forest focus:outline-none focus:border-amber transition-colors text-right"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="₹"
            />
          </div>
          <button type="submit" className="w-full md:w-auto bg-forest text-offwhite px-10 py-3 font-body tracking-widest uppercase text-sm hover:bg-forest/90 transition-colors">
            Add
          </button>
        </form>

        <div>
          <h3 className="font-body text-[#6B6560] text-xs uppercase tracking-widest mb-4 border-b border-[#6B6560]/20 pb-4">Recent Spends</h3>
          {spends.length > 0 ? spends.map(s => (
            <SpendItem key={s.id} spend={s} onDelete={(id) => deleteSpend(currentUser.uid, id)} />
          )) : (
            <p className="font-body italic text-[#6B6560] py-6">No spends logged this month.</p>
          )}
        </div>
      </div>
    </>
  );
}
