import { db } from './firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';

export const toggleWorkout = async (userId, dateStr, whatDidYouDo = "") => {
  const workoutRef = doc(db, 'users', userId, 'workouts', dateStr);
  const snap = await getDoc(workoutRef);
  if (snap.exists() && snap.data().completed) {
    await setDoc(workoutRef, { completed: false, whatDidYouDo }, { merge: true });
  } else {
    await setDoc(workoutRef, { completed: true, whatDidYouDo, date: dateStr }, { merge: true });
  }
};
