import { useState, useEffect } from 'react';
import { db } from '../services/firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';

export function useWorkout(userId) {
  const [workouts, setWorkouts] = useState([]);
  
  useEffect(() => {
    if (!userId) return;
    const now = new Date();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(now.getDate() - 30);
    const dateStr = thirtyDaysAgo.toISOString().split('T')[0];

    const workoutsRef = collection(db, 'users', userId, 'workouts');
    const q = query(workoutsRef, where("date", ">=", dateStr));

    const unsub = onSnapshot(q, (snapshot) => {
      const data = [];
      snapshot.forEach(doc => {
        if(doc.data().completed) data.push(doc.data());
      });
      setWorkouts(data);
    });
    return () => unsub();
  }, [userId]);

  return { workouts };
}
