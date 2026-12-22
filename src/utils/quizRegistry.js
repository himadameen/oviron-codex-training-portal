import { quizCatalog } from '../data/quizCatalog.js';
import {
  quizQuestionsParts13,
  totalMarksParts13,
  quizTitleParts13,
} from '../data/quizQuestionsParts13.js';
import { topics } from '../data/topics.js';

const questionSets = {
  'quiz-1': {
    questions: quizQuestionsParts13,
    totalMarks: totalMarksParts13,
    title: quizTitleParts13,
    course: 'Fundamentals of React JS — Parts 1, 2 & 3',
  },
};

export function getQuizPack(quizId) {
  return questionSets[quizId] ?? null;
}

export function isQuizImplemented(quizId) {
  return Boolean(questionSets[quizId]);
}

export function isQuizUnlocked(quizId, completedTopics) {
  const item = quizCatalog.find(q => q.id === quizId);
  if (!item) return false;
  if (item.unlock === 'always') return isQuizImplemented(quizId);
  if (item.unlock === 'future' || item.unlock === 'part-in-progress') return false;
  if (item.unlock === 'part3-session') {
    return completedTopics.length >= topics.length && isQuizImplemented(quizId);
  }
  return false;
}

export function getQuizStatus(quizId, completedTopics, quizProgress) {
  const item = quizCatalog.find(q => q.id === quizId);
  if (!item) return 'unknown';
  if (item.unlock === 'future') return 'upcoming';
  if (item.unlock === 'part-in-progress') return 'series-in-progress';
  if (!isQuizUnlocked(quizId, completedTopics)) return 'locked';
  if (quizProgress?.draft) return 'resume';
  if (quizProgress?.result) return 'completed';
  return 'available';
}

export function formatQuizStatus(status) {
  const labels = {
    available: 'Ready',
    resume: 'Attempt in progress',
    completed: 'Completed',
    locked: 'Locked',
    'series-in-progress': 'Part 4 in progress',
    upcoming: 'More quizzes coming',
    unknown: '',
  };
  return labels[status] ?? status;
}

export function isQuizStartable(status) {
  return status === 'available' || status === 'resume' || status === 'completed';
}

export function sortedQuizCatalog() {
  return [...quizCatalog].sort((a, b) => a.order - b.order);
}

/** True when this quiz pack includes Part 3 module–mapped questions. */
export function packHasPart3TopicBreakdown(pack) {
  const topicIds = new Set(topics.map(topic => topic.id));
  return pack?.questions?.some(question => topicIds.has(question.topic)) ?? false;
}