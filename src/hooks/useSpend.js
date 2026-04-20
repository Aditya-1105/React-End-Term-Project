import { useState, useEffect } from 'react';
import { db } from '../services/firebase';
import { collection, query, where, onSnapshot, doc } from 'firebase/firestore';

export function useSpend(userId) {
  const [budget, setBudget] = useState(0);
  const [spends, setSpends] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const userRef = doc(db, 'users', userId);
    const unsubUser = onSnapshot(userRef, (docSnap) => {
      if (docSnap.exists() && docSnap.data().monthlyBudget) {
        setBudget(docSnap.data().monthlyBudget);
      }
    });

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    
    const spendsRef = collection(db, 'users', userId, 'spends');
    const q = query(spendsRef, where("date", ">=", startOfMonth));
    
    const unsubSpends = onSnapshot(q, (snapshot) => {
      const data = [];
      snapshot.forEach(doc => {
        data.push({ id: doc.id, ...doc.data() });
      });
      data.sort((a,b) => new Date(b.date) - new Date(a.date));
      setSpends(data);
      setLoading(false);
    });

    return () => {
      unsubUser();
      unsubSpends();
    };
  }, [userId]);

  return { budget, spends, loading };
}
