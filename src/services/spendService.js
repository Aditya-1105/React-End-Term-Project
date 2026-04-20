import { db } from './firebase';
import { collection, doc, setDoc, getDoc, getDocs, query, where, addDoc, onSnapshot, deleteDoc } from 'firebase/firestore';

export const setMonthlyBudget = async (userId, budget) => {
  const userRef = doc(db, 'users', userId);
  await setDoc(userRef, { monthlyBudget: Number(budget) }, { merge: true });
};

export const logSpend = async (userId, amount, label) => {
  const spendRef = collection(db, 'users', userId, 'spends');
  await addDoc(spendRef, {
    amount: Number(amount),
    label,
    date: new Date().toISOString()
  });
};

export const deleteSpend = async (userId, spendId) => {
  const docRef = doc(db, 'users', userId, 'spends', spendId);
  await deleteDoc(docRef);
};
