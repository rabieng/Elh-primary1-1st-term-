import { initAnalytics } from './firebase';
import { logEvent } from 'firebase/analytics';

// تتبع إكمال المرحلة
export const trackStageCompletion = async (unitId: number, stageId: number) => {
  const analytics = await initAnalytics();
  if (analytics) {
    logEvent(analytics, 'stage_complete', {
      unit_id: unitId,
      stage_id: stageId,
    });
  }
};

// تتبع أداء الطفل في معمل الصوتيات
export const trackPhonicsScore = async (word: string, score: number) => {
  const analytics = await initAnalytics();
  if (analytics) {
    logEvent(analytics, 'phonics_attempt', {
      target_word: word,
      accuracy_score: score,
    });
  }
};
