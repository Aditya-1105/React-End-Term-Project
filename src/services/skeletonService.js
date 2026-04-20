import { db } from './firebase';
import { doc, setDoc } from 'firebase/firestore';

export const updateSkeleton = async (userId, anchors) => {
  const ref = doc(db, 'users', userId, 'skeleton', 'default');
  await setDoc(ref, { anchors }, { merge: true });
};
