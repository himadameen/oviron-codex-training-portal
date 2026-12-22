import { getOrderedQuestions } from './quizOrder.js';
import { getQuizPack } from './quizRegistry.js';

export function classifyScore(score, totalMarks) {
  const ratio = totalMarks > 0 ? score / totalMarks : 0;
  if (ratio >= 26 / 30) return 'Excellent';
  if (ratio >= 20 / 30) return 'Good';
  if (ratio >= 15 / 30) return 'Needs Improvement';
  return 'Revision Recommended';
}

export function scoreQuiz(answers, quizId, questionOrder) {
  const pack = getQuizPack(quizId);
  if (!pack) {
    return {
      score: 0,
      percentage: 0,
      category: 'Revision Recommended',
      correct: 0,
      incorrect: 0,
      unanswered: 0,
      topicScores: {},
      review: [],
      totalMarks: 0,
    };
  }

  const { totalMarks } = pack;
  const questions = getOrderedQuestions(pack, questionOrder);
  const topicScores = {};

  const review = questions.map(question => {
    const selected = answers[question.id];
    const status = selected == null ? 'unanswered' : selected === question.correct ? 'correct' : 'incorrect';
    const earned = status === 'correct' ? question.marks : 0;

    const topic = topicScores[question.topic] ??= { earned: 0, possible: 0 };
    topic.earned += earned;
    topic.possible += question.marks;

    return { ...question, selected, status, earned };
  });

  const score = review.reduce((sum, item) => sum + item.earned, 0);
  return {
    score,
    totalMarks,
    percentage: totalMarks ? Math.round((100 * score) / totalMarks) : 0,
    category: classifyScore(score, totalMarks),
    correct: review.filter(item => item.status === 'correct').length,
    incorrect: review.filter(item => item.status === 'incorrect').length,
    unanswered: review.filter(item => item.status === 'unanswered').length,
    topicScores,
    review,
  };
}