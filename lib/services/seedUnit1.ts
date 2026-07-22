import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { UNIT_1_DATA } from '@/data/unit1Content';

export const seedUnit1ToFirestore = async () => {
  try {
    const unitRef = doc(db, 'curriculum_units', 'unit_1');
    await setDoc(unitRef, UNIT_1_DATA, { merge: true });
    console.log("✅ Unit 1 Data seeded successfully to Firestore!");
    return { success: true };
  } catch (error) {
    console.error("❌ Error seeding Unit 1:", error);
    return { success: false, error };
  }
};
