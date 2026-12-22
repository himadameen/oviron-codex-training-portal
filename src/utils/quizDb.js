import { addDoc, collection, getDocs, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase.js';
import { getQuizCatalogItem } from '../data/quizCatalog.js';
import { getQuizPack } from './quizRegistry.js';
import { attemptSubmittedAt } from './leaderboard.js';

export async function saveQuizAttempt({ name, department = '', summary, quizId, durationMs = null }) {
  if (!isFirebaseConfigured() || !db) {
    return { ok: false, reason: 'not_configured' };
  }

  const pack = getQuizPack(quizId);
  const catalog = getQuizCatalogItem(quizId);

  try {
    const participantName = (name || '').trim() || 'Anonymous';
    const dept = (department || '').trim();
    const ref = await addDoc(collection(db, 'quizAttempts'), {
      participantName,
      department: dept || null,
      quizId,
      quizLabel: catalog ? `${catalog.listLabel} — ${catalog.partsLabel}` : quizId,
      marksObtained: summary.score,
      totalMarks: summary.totalMarks ?? pack?.totalMarks,
      percentage: summary.percentage,
      performanceCategory: summary.category,
      correctCount: summary.correct,
      incorrectCount: summary.incorrect,
      unansweredCount: summary.unanswered,
      submittedAt: serverTimestamp(),
      clientSubmittedAt: new Date().toISOString(),
      durationMs: durationMs != null && durationMs >= 0 ? Math.round(durationMs) : null,
      course: pack?.course ?? 'React JS Training Series',
    });
    return { ok: true, id: ref.id };
  } catch (error) {
    console.error('Failed to save quiz attempt:', error);
    return {
      ok: false,
      reason: 'error',
      message: error?.message ?? 'Unknown error',
      code: error?.code ?? 'unknown',
    };
  }
}

export function normalizeFirestoreAttempt(docSnap) {
  const data = docSnap.data();
  const marksObtained = data.marksObtained ?? data.score ?? data.marks ?? 0;
  const participantName = (
    data.participantName
    ?? data.participant
    ?? data.name
    ?? data.traineeName
    ?? ''
  ).toString().trim() || 'Anonymous';

  return {
    id: docSnap.id,
    ...data,
    participantName,
    department: (data.department ?? '').toString().trim(),
    marksObtained,
    totalMarks: data.totalMarks ?? data.total ?? null,
    quizId: data.quizId || 'quiz-1',
  };
}

/** Which stored attempts belong on this quiz's board (includes legacy Part 3 → quiz-2 rows on Quiz 1). */
export function attemptMatchesQuiz(attempt, quizId) {
  if (!quizId || quizId === 'all') return true;
  const stored = attempt.quizId || 'quiz-1';
  if (quizId === 'quiz-1') {
    return stored === 'quiz-1' || stored === 'quiz-2';
  }
  return stored === quizId;
}

export async function fetchQuizAttemptsForLeaderboard(quizId) {
  if (!isFirebaseConfigured() || !db) {
    return { ok: false, reason: 'not_configured', attempts: [], totalInStore: 0 };
  }

  try {
    const snapshot = await getDocs(collection(db, 'quizAttempts'));
    const allAttempts = snapshot.docs.map(normalizeFirestoreAttempt);
    const attempts = allAttempts.filter(attempt => attemptMatchesQuiz(attempt, quizId));
    return { ok: true, attempts, totalInStore: allAttempts.length };
  } catch (error) {
    console.error('Failed to load leaderboard:', error);
    return {
      ok: false,
      reason: 'error',
      message: error?.message ?? 'Unknown error',
      code: error?.code ?? 'unknown',
      attempts: [],
      totalInStore: 0,
    };
  }
}

/** Quiz id with the most recent submission (for default dropdown). */
export async function fetchDefaultLeaderboardQuizId(fallbackQuizId = 'quiz-1') {
  if (!isFirebaseConfigured() || !db) return fallbackQuizId;

  try {
    const snapshot = await getDocs(collection(db, 'quizAttempts'));
    let bestId = fallbackQuizId;
    let bestTime = 0;
    const seen = new Set();

    snapshot.docs.forEach(docSnap => {
      const data = docSnap.data();
      if (data.quizId) seen.add(data.quizId);
      const at = attemptSubmittedAt({ ...data, id: docSnap.id });
      if (at >= bestTime) {
        bestTime = at;
        bestId = data.quizId || bestId;
      }
    });

    return bestId || fallbackQuizId;
  } catch {
    return fallbackQuizId;
  }
}