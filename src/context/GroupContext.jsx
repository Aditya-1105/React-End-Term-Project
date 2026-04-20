import React, { createContext, useState, useEffect } from 'react';
import { db } from '../services/firebase';
import { useAuth } from '../hooks/useAuth';
import { doc, onSnapshot } from 'firebase/firestore';

export const GroupContext = createContext();

export function GroupProvider({ children }) {
  const { currentUser } = useAuth();
  const [groupCode, setGroupCode] = useState(null);
  const [groupMembers, setGroupMembers] = useState([]);
  const [todaysMeals, setTodaysMeals] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) {
      setGroupCode(null);
      setLoading(false);
      return;
    }

    const userRef = doc(db, 'users', currentUser.uid);
    const unsubUser = onSnapshot(userRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.groupCode !== groupCode) {
          setGroupCode(data.groupCode);
        }
      }
      setLoading(false);
    }, (error) => {
      console.warn("User doc listener error:", error);
      setLoading(false);
    });

    return () => unsubUser();
  }, [currentUser, groupCode]);

  useEffect(() => {
    if (!groupCode) {
      setGroupMembers([]);
      setTodaysMeals(null);
      return;
    }

    const groupRef = doc(db, 'groups', groupCode);
    const unsubGroup = onSnapshot(groupRef, (docSnap) => {
      if (docSnap.exists()) {
        setGroupMembers(docSnap.data().members || []);
      }
    });

    const todayStr = new Date().toISOString().split('T')[0];
    const mealsRef = doc(db, 'groups', groupCode, 'meals', todayStr);
    const unsubMeals = onSnapshot(mealsRef, (docSnap) => {
      if (docSnap.exists()) {
        setTodaysMeals(docSnap.data());
      } else {
        setTodaysMeals(null);
      }
    });

    return () => {
      unsubGroup();
      unsubMeals();
    };
  }, [groupCode]);

  const value = {
    groupCode,
    groupMembers,
    todaysMeals,
    loading
  };

  return (
    <GroupContext.Provider value={value}>
      {children}
    </GroupContext.Provider>
  );
}
