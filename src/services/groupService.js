// src/services/groupService.js
import { db } from './firebase';
import { collection, doc, setDoc, getDoc, updateDoc, arrayUnion } from 'firebase/firestore';

export const generateInviteCode = () => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};

export const createGroup = async (userId, userName) => {
  const code = generateInviteCode();
  const groupRef = doc(collection(db, 'groups'), code);
  await setDoc(groupRef, {
    members: [{ uid: userId, name: userName }],
    createdAt: new Date().toISOString()
  });
  
  const userRef = doc(db, 'users', userId);
  await setDoc(userRef, { groupCode: code, name: userName }, { merge: true });
  return code;
};

export const joinGroup = async (userId, userName, code) => {
  const codeUpper = code.toUpperCase();
  const groupRef = doc(db, 'groups', codeUpper);
  const groupSnap = await getDoc(groupRef);
  
  if (!groupSnap.exists()) {
    throw new Error("Group not found");
  }
  
  await updateDoc(groupRef, {
    members: arrayUnion({ uid: userId, name: userName })
  });
  
  const userRef = doc(db, 'users', userId);
  await setDoc(userRef, { groupCode: codeUpper, name: userName }, { merge: true });
  return codeUpper;
};

export const setMealDecision = async (groupCode, dateStr, mealType, location, budget) => {
  const mealRef = doc(db, 'groups', groupCode, 'meals', dateStr);
  await setDoc(mealRef, {
    [mealType]: { location, budget: Number(budget) }
  }, { merge: true });
};
