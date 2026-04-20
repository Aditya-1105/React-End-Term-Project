import React, { useState, useEffect, useMemo } from 'react';
import StatCard from '../components/StatCard';
import AnchorRow from '../components/AnchorRow';
import { useAuth } from '../hooks/useAuth';
import { useGroup } from '../hooks/useGroup';
import { useSpend } from '../hooks/useSpend';
import { useWorkout } from '../hooks/useWorkout';
import { db } from '../services/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { useInsights } from '../hooks/useInsights';
import InsightCard from '../components/InsightCard';

export default function Dashboard() {
  const { currentUser } = useAuth();
  const { todaysMeals } = useGroup();
  const { budget, spends } = useSpend(currentUser?.uid);
  const { workouts } = useWorkout(currentUser?.uid);
  const [anchors, setAnchors] = useState([]);
  const [greeting, setGreeting] = useState('');
  const [firstName, setFirstName] = useState('');

  const totalSpent = useMemo(() => spends.reduce((sum, s) => sum + s.amount, 0), [spends]);
  const isBudgetWarning = budget > 0 && totalSpent >= budget * 0.8;

  const insights = useInsights({ spends, budget, workouts, todaysMeals });

  const streak = useMemo(() => {
    let count = 0;
    const todayStr = new Date().toISOString().split('T')[0];
    const isWorkedOutToday = workouts.some(w => w.date === todayStr);

    for (let i = 0; i < 30; i++) {
      const d = new Date();
      d.setDate(new Date().getDate() - i);
      const dStr = d.toISOString().split('T')[0];

      if (workouts.some(w => w.date === dStr)) {
        count++;
      } else {
        if (dStr === todayStr && !isWorkedOutToday) continue;
        break;
      }
    }
    return count;
  }, [workouts]);

  const mealsStatus = todaysMeals && Object.keys(todaysMeals).length >= 3 ? 'Planned' : 'Not yet';

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Morning');
    else if (hour < 17) setGreeting('Afternoon');
    else setGreeting('Evening');

    const fetchData = async () => {
      if (!currentUser) return;

      // Try Firestore first
      const userRef = doc(db, 'users', currentUser.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists() && userSnap.data().name) {
        setFirstName(userSnap.data().name);
      } else if (currentUser.displayName) {
        // Fall back to Firebase Auth displayName
        setFirstName(currentUser.displayName);
      }
      // If neither exists, show no name — don't logout

      const ref = doc(db, 'users', currentUser.uid, 'skeleton', 'default');
      const snap = await getDoc(ref);
      if (snap.exists() && snap.data().anchors) {
        setAnchors(snap.data().anchors);
      }
    };

    fetchData();
  }, [currentUser]);

  return (
    <>
      <h2 className="font-display text-4xl text-forest mb-12">{greeting}{firstName ? `, ${firstName}` : ''}.</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <StatCard
          label="Food Spent"
          value={`₹${totalSpent} / ₹${budget || 0}`}
          type={isBudgetWarning ? 'warning' : 'normal'}
        />
        <StatCard
          label="Workout Streak"
          value={`${streak} days`}
          type="normal"
        />
        <StatCard
          label="Today's Meals"
          value={mealsStatus}
          type={mealsStatus === 'Planned' ? 'success' : 'normal'}
        />
      </div>

      {insights.length > 0 && (
  <div className="mb-12">
    <p className="font-body text-xs text-[#6B6560] uppercase tracking-widest mb-4">This Week's Insights</p>
    {insights.map((insight, i) => <InsightCard key={i} insight={insight} />)}
  </div>
)}

      <div className="mb-8">
        <h3 className="font-display text-3xl text-forest mb-8 border-b border-[#6B6560]/20 pb-4">Today's Skeleton</h3>
        <div className="pl-4 mt-8">
          {anchors.length > 0 ? anchors.map((a, i) => (
            <AnchorRow key={i} label={a.label} time={a.time} isLast={i === anchors.length - 1} />
          )) : (
            <p className="text-[#6B6560] font-body italic text-lg">No anchors set yet. Visit the Skeleton tab.</p>
          )}
        </div>
      </div>
    </>
  );
}