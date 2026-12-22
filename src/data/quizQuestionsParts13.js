import { quizQuestions as part3Questions } from './quizQuestions.js';
import { quizQuestionsPart12 } from './quizQuestionsPart12.js';

const part3InQuiz1 = part3Questions.map(question => ({
  ...question,
  id: question.id + quizQuestionsPart12.length,
}));

/** Quiz 1 — Parts 1, 2 & 3 (fundamentals through state management) */
export const quizQuestionsParts13 = [...quizQuestionsPart12, ...part3InQuiz1];

export const totalMarksParts13 = quizQuestionsParts13.reduce((total, question) => total + question.marks, 0);
export const quizTitleParts13 = 'QUIZ 1 — React Training (Parts 1, 2 & 3)';