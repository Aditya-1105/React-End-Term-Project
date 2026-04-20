import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { updateSkeleton } from '../services/skeletonService';
import AnchorRow from '../components/AnchorRow';
import TimePicker from '../components/TimePicker';
import { db } from '../services/firebase';
import { doc, getDoc } from 'firebase/firestore';

export default function DaySkeleton() {
  const { currentUser } = useAuth();
  const [anchors, setAnchors] = useState([]);
  const [label, setLabel] = useState('');
  const [time, setTime] = useState('6:30 AM');

  useEffect(() => {
    const fetchSkeleton = async () => {
      const ref = doc(db, 'users', currentUser.uid, 'skeleton', 'default');
      const snap = await getDoc(ref);
      if (snap.exists() && snap.data().anchors) {
        setAnchors(snap.data().anchors);
      }
    };
    fetchSkeleton();
  }, [currentUser]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (anchors.length >= 6) return;
    if (label && time) {
      const newAnchors = [...anchors, { label, time }];
      setAnchors(newAnchors);
      await updateSkeleton(currentUser.uid, newAnchors);
      setLabel('');
      setTime('');
    }
  };

  const handleRemove = async (index) => {
    const newAnchors = anchors.filter((_, i) => i !== index);
    setAnchors(newAnchors);
    await updateSkeleton(currentUser.uid, newAnchors);
  };

  return (
    <>
      <div className="mb-12 border-b border-[#6B6560]/20 pb-6">
        <h2 className="font-display text-4xl text-forest mb-6">Day Skeleton</h2>
        <p className="font-body text-[#6B6560] leading-relaxed max-w-2xl text-lg">
          Set up to 6 fixed daily anchors. This is the unchangeable spine of your day. No notifications, no reminders. Just a visible plan.
        </p>
      </div>

      <div className="mb-16 pl-2">
        {anchors.length > 0 ? anchors.map((a, i) => (
          <div key={i} className="group relative">
             <AnchorRow label={a.label} time={a.time} isLast={i === anchors.length - 1} />
             <button 
               onClick={() => handleRemove(i)}
               className="absolute right-4 top-8 text-[#6B6560]/40 hover:text-[#C0392B] opacity-0 group-hover:opacity-100 transition-opacity font-body text-xs uppercase tracking-widest bg-white pl-4"
             >
               Remove
             </button>
          </div>
        )) : (
          <p className="font-body italic text-[#6B6560] mb-8">No anchors defined yet.</p>
        )}
      </div>

      {anchors.length < 6 && (
        <div className="bg-white border-t-4 border-forest shadow-[0_2px_8px_rgba(0,0,0,0.08)] p-8 md:p-10">
          <h3 className="font-display text-2xl text-forest mb-8">Add an Anchor</h3>
          <form onSubmit={handleAdd} className="flex flex-col gap-10">
            <div className="flex flex-col md:flex-row gap-10 items-start">
              <div className="flex-1 w-full mt-2">
                <label className="block font-body text-xs text-[#6B6560] uppercase tracking-widest mb-4">Label</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Workout"
                  className="w-full border-b-2 border-[#6B6560]/30 bg-transparent py-2 font-display text-2xl text-forest focus:outline-none focus:border-amber transition-colors"
                  value={label}
                  onChange={e => setLabel(e.target.value)}
                />
              </div>
              <div className="w-full md:w-auto">
                <label className="block font-body text-xs text-[#6B6560] uppercase tracking-widest mb-4">Time</label>
                <TimePicker value={time} onChange={setTime} />
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6 pt-6 border-t border-[#6B6560]/10">
              <div className="font-body text-[#6B6560] text-lg flex-1 text-center md:text-left">
                Setting anchor for <span className="text-forest font-semibold tracking-wide">{time}</span>
              </div>
              <button type="submit" className="w-full md:w-auto bg-forest text-offwhite px-12 py-4 font-body tracking-widest uppercase text-sm hover:bg-forest/90 transition-colors shadow-sm">
                Add Anchor
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
