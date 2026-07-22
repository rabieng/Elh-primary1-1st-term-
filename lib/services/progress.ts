import { db } from '../firebase';
import { doc, getDoc, setDoc, updateDoc, increment } from 'firebase/firestore';

// 1. جلب بيانات الطفل
export const getChildProfile = async (childId: string) => {
  const docRef = doc(db, 'child_profiles', childId);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data();
  }
  return null;
};

// 2. تحديث النجوم والعملات عند إنجاز مرحلة
export const addRewards = async (childId: string, starsCount: number, coinsCount: number) => {
  const docRef = doc(db, 'child_profiles', childId);
  await updateDoc(docRef, {
    stars: increment(starsCount),
    coins: increment(coinsCount),
  });
};

// 3. تحديث المرحلة المكتملة في الوحدة
export const completeStage = async (childId: string, unitId: number, stageId: number) => {
  const progressRef = doc(db, 'unit_progress', `${childId}_unit${unitId}`);
  await setDoc(
    progressRef,
    {
      unitId,
      currentStage: stageId + 1,
      updatedAt: new Date().toISOString(),
    },
    { merge: true }
  );
};
