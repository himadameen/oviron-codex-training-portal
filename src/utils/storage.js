import { topics } from '../data/topics.js';
import { getQuizPack, isQuizImplemented } from './quizRegistry.js';
import { normalizeQuestionOrder, shuffleQuestionIds } from './quizOrder.js';

const storageKey = 'react-academy-part-3:v3';

export function createDraft(name = '', quizId = 'quiz-1', department = '') {
  return {
    quizId,
    name: name.trim().slice(0, 80),
    department: department.trim().slice(0, 80),
    answers: {},
    lockedIds: [],
    questionOrder: shuffleQuestionIds(quizId),
    position: 0,
    startedAt: new Date().toISOString(),
  };
}

function shiftAnswerIds(attempt, offset) {
  if (!attempt?.answers || offset === 0) return attempt;
  const answers = Object.fromEntries(
    Object.entries(attempt.answers).map(([id, value]) => [Number(id) + offset, value]),
  );
  return { ...attempt, answers };
}

function restoreAttempt(attempt, quizId, { reshuffleOrder = false } = {}) {
  if (!attempt || typeof attempt !== 'object' || Array.isArray(attempt)) return null;
  if (!isQuizImplemented(quizId)) return null;

  const pack = getQuizPack(quizId);
  const answers = Object.fromEntries(pack.questions.flatMap(question => {
    const answer = attempt.answers?.[question.id];
    return Number.isInteger(answer) && answer >= 0 && answer < question.options.length
      ? [[question.id, answer]]
      : [];
  }));
  const lockedIds = Array.isArray(attempt.lockedIds)
    ? attempt.lockedIds.filter(id => pack.questions.some(question => question.id === id))
    : [];
  const questionOrder = reshuffleOrder
    ? shuffleQuestionIds(quizId)
    : normalizeQuestionOrder(quizId, attempt.questionOrder);
  const position = reshuffleOrder
    ? 0
    : Number.isInteger(attempt.position)
      ? Math.min(Math.max(attempt.position, 0), pack.questions.length - 1)
      : 0;

  return {
    quizId,
    name: typeof attempt.name === 'string' ? attempt.name.trim().slice(0, 80) : '',
    department: typeof attempt.department === 'string' ? attempt.department.trim().slice(0, 80) : '',
    answers,
    lockedIds,
    questionOrder,
    position,
    startedAt: typeof attempt.startedAt === 'string' ? attempt.startedAt : new Date().toISOString(),
  };
}

function emptyQuizzes() {
  return {
    'quiz-1': { draft: null, result: null },
    'quiz-2': { draft: null, result: null },
    'quiz-3': { draft: null, result: null },
  };
}

function mergeLegacyQuiz2IntoQuiz1(quizzes) {
  const legacy = quizzes['quiz-2'];
  if (!legacy) return;
  const target = quizzes['quiz-1'];
  const offset = 10;

  if (legacy.draft && !target.draft) {
    target.draft = restoreAttempt(shiftAnswerIds(legacy.draft, offset), 'quiz-1');
  }
  if (legacy.result && !target.result) {
    target.result = restoreAttempt(shiftAnswerIds(legacy.result, offset), 'quiz-1');
  }
}

function migrateSaved(saved) {
  const completedTopics = topics
    .map(topic => topic.id)
    .filter(id => Array.isArray(saved.completedTopics) && saved.completedTopics.includes(id));

  if (saved.quizzes && typeof saved.quizzes === 'object') {
    const quizzes = emptyQuizzes();
    for (const id of Object.keys(quizzes)) {
      if (saved.quizzes[id]) {
        quizzes[id] = {
          draft: restoreAttempt(saved.quizzes[id].draft, id, { reshuffleOrder: true }),
          result: restoreAttempt(saved.quizzes[id].result, id),
        };
      }
    }
    mergeLegacyQuiz2IntoQuiz1(quizzes);
    return { completedTopics, quizzes };
  }

  const quizzes = emptyQuizzes();
  if (saved.draft || saved.result) {
    const shifted = {
      draft: shiftAnswerIds(saved.draft, 10),
      result: shiftAnswerIds(saved.result, 10),
    };
    quizzes['quiz-1'] = {
      draft: restoreAttempt(shifted.draft, 'quiz-1'),
      result: restoreAttempt(shifted.result, 'quiz-1'),
    };
  }
  return { completedTopics, quizzes };
}

export function readProgress() {
  const defaults = { completedTopics: [], quizzes: emptyQuizzes() };
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey))
      ?? JSON.parse(window.localStorage.getItem('react-academy-part-3:v2'))
      ?? JSON.parse(window.localStorage.getItem('react-academy-part-3:v1'));
    if (!saved || typeof saved !== 'object') return defaults;
    return migrateSaved(saved);
  } catch {
    return defaults;
  }
}

export function saveProgress(progress) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

export function getQuizProgress(progress, quizId) {
  return progress.quizzes?.[quizId] ?? { draft: null, result: null };
}