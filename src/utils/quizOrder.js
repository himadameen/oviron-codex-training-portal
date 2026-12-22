import { getQuizPack } from './quizRegistry.js';

export function shuffleQuestionIds(quizId) {
  const pack = getQuizPack(quizId);
  if (!pack) return [];
  const ids = pack.questions.map(question => question.id);
  for (let index = ids.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [ids[index], ids[swap]] = [ids[swap], ids[index]];
  }
  return ids;
}

export function normalizeQuestionOrder(quizId, order) {
  const pack = getQuizPack(quizId);
  if (!pack) return [];
  const validIds = new Set(pack.questions.map(question => question.id));
  const cleaned = Array.isArray(order)
    ? order.filter(id => validIds.has(id))
    : [];
  const missing = pack.questions
    .map(question => question.id)
    .filter(id => !cleaned.includes(id));
  return [...cleaned, ...missing];
}

export function getOrderedQuestions(pack, questionOrder) {
  if (!pack || !questionOrder?.length) return pack?.questions ?? [];
  const byId = new Map(pack.questions.map(question => [question.id, question]));
  return questionOrder.map(id => byId.get(id)).filter(Boolean);
}