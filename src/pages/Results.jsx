import { ArrowRight, Check, CircleHelp, ClipboardList, Printer, RotateCcw, Trophy, X } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router';
import Dialog from '../components/Dialog.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { OptionText, QuestionPrompt } from '../components/QuizQuestion.jsx';
import ResultCard from '../components/ResultCard.jsx';
import { optionLetters } from '../data/quizQuestions.js';
import { getQuizCatalogItem } from '../data/quizCatalog.js';
import { topics } from '../data/topics.js';
import { getQuizProgress } from '../utils/storage.js';
import { getQuizPack, packHasPart3TopicBreakdown } from '../utils/quizRegistry.js';
import { scoreQuiz } from '../utils/quizScoring.js';

const reviewLabels = { correct: 'Correct', incorrect: 'Incorrect', unanswered: 'Unanswered' };
const categoryGuidance = {
  Excellent: 'Try explaining the concepts to a teammate.',
  Good: 'Review any missed answers, then reinforce them in the training modules.',
  'Needs Improvement': 'Revisit the topics where you lost marks before taking the quiz again.',
  'Revision Recommended': 'Work through the training modules and try the lab before your next attempt.',
};

function AnswerReview({ item }) {
  return (
    <article className="card review-card">
      <header>
        <h3><span>Q{item.id}</span> {item.title}</h3>
        <span className={`badge ${item.status === 'correct' ? 'badge-green' : item.status === 'incorrect' ? 'badge-red' : 'badge-neutral'}`}>{reviewLabels[item.status]} · {item.earned}/{item.marks} marks</span>
      </header>
      <QuestionPrompt question={item} compact />
      <div className="review-answers">
        <div><strong>Your answer</strong>{item.selected == null ? <p>No answer selected</p> : <p><span className="option-letter">{optionLetters[item.selected]}</span><OptionText question={item} optionIndex={item.selected} /></p>}</div>
        <div><strong>Correct answer</strong><p><span className="option-letter">{optionLetters[item.correct]}</span><OptionText question={item} optionIndex={item.correct} /></p></div>
      </div>
      <div className="review-explanation"><strong>Explanation</strong><p>{item.explanation} {item.answerNote}</p></div>
    </article>
  );
}

export default function Results({ progress, quizDbSync, onDismissQuizSync, onRetake }) {
  const { quizId: paramQuizId } = useParams();
  const location = useLocation();
  const [confirmRetake, setConfirmRetake] = useState(false);

  const quizId = paramQuizId ?? 'quiz-1';
  const catalog = getQuizCatalogItem(quizId);
  const pack = getQuizPack(quizId);

  if (!catalog || !pack) {
    return <Navigate to="/quiz" replace />;
  }

  const { draft, result } = getQuizProgress(progress, quizId);
  const dbSync = quizDbSync ?? location.state?.quizDbSync;
  const showThankYou = Boolean(location.state?.fromSubmit);

  if (!result) {
    return (
      <>
        <div className="page-heading"><div><p className="eyebrow section-kicker">Knowledge assessment</p><h1>Assessment Results</h1><p>{catalog.listLabel} — {catalog.partsLabel}</p></div></div>
        <section className="card empty-panel"><span className="icon-well well-blue"><ClipboardList size={25} /></span><h2>No results yet</h2><p>Submit {catalog.listLabel} to see your score and explanations.</p><Link to={draft ? `/quiz/${quizId}` : '/quiz'} className="button button-primary">{draft ? 'Resume Quiz' : 'Go to quizzes'} <ArrowRight size={17} /></Link></section>
      </>
    );
  }

  const summary = scoreQuiz(result.answers, quizId, result.questionOrder);

  function handleRetake() {
    onRetake(quizId);
  }

  return (
    <div className="results-page">
      {showThankYou && (
        <section className="thank-you-banner card" role="status">
          <h2>Thank you for taking the quiz!</h2>
          <p>Your submission has been processed. Review your score and explanations below.</p>
        </section>
      )}
      <div className="page-heading results-heading">
        <div>
          <p className="eyebrow section-kicker">{catalog.listLabel} — {catalog.partsLabel}</p>
          <h1>Assessment Results</h1>
          <p>
            {result.name
              ? `Submitted by ${result.name}${result.department ? ` · ${result.department}` : ''}`
              : pack.title}
          </p>
        </div>
        <div className="button-group result-actions">
          <button type="button" className="button button-secondary" onClick={() => window.print()}><Printer size={17} /> Print Results</button>
          <button type="button" className="button button-primary" onClick={() => (draft ? setConfirmRetake(true) : handleRetake())}><RotateCcw size={17} /> Retake Quiz</button>
          <Link className="button button-secondary" to="/quiz">All quizzes</Link>
        </div>
      </div>
      {dbSync?.ok === false && dbSync.reason === 'not_configured' && (
        <p className="results-notice" role="status">Quiz saved on this device only. Add Firebase credentials in <code>.env</code> to record submissions in the database.</p>
      )}
      {dbSync?.ok === false && dbSync.reason === 'error' && (
        <p className="storage-warning" role="alert">
          Could not save to Firestore ({dbSync.code}: {dbSync.message}). Your results below are still saved in this browser.
          {' '}<button type="button" className="text-link" onClick={onDismissQuizSync}>Dismiss</button>
        </p>
      )}
      {dbSync?.ok && (
        <p className="results-notice" role="status">
          Quiz submission recorded for <strong>{result.name || 'Anonymous'}</strong>
          {result.department ? <> ({result.department})</> : null}
          {' '}
          — {summary.score} / {summary.totalMarks} marks.
        </p>
      )}
      {draft && <p className="results-notice"><Link className="text-link" to={`/quiz/${quizId}`}>Resume your in-progress quiz <ArrowRight size={16} /></Link></p>}
      <section className="result-hero" aria-label="Overall score">
        <div><span className="icon-well"><Trophy size={24} /></span><p className="eyebrow">Performance category</p><h2>{summary.category}</h2><p>{categoryGuidance[summary.category]}</p></div>
        <div className="score-display"><strong>{summary.score}<small> / {summary.totalMarks}</small></strong><span>{summary.percentage}% · marks obtained</span></div>
      </section>
      <div className="result-metrics">
        <ResultCard label="Correct answers" value={summary.correct} tone="mint" Icon={Check} />
        <ResultCard label="Incorrect answers" value={summary.incorrect} tone="pink" Icon={X} />
        <ResultCard label="Unanswered" value={summary.unanswered} tone="amber" Icon={CircleHelp} />
      </div>
      {packHasPart3TopicBreakdown(pack) && (
        <section className="card results-breakdown" aria-labelledby="topic-results-heading">
          <div className="panel-heading"><div><h2 id="topic-results-heading">Topic-wise performance</h2><p>Part 3 questions in this quiz, mapped to each training module.</p></div></div>
          <ul>
            {topics.map(topic => {
              const topicScore = summary.topicScores[topic.id];
              return (
                <li key={topic.id}>
                  <Link to={`/topics/${topic.id}`}>{topic.shortTitle}</Link>
                  {topicScore ? <><ProgressBar value={topicScore.earned} max={topicScore.possible} label={`${topic.shortTitle} marks`} /><strong>{topicScore.earned} / {topicScore.possible}</strong></> : <span className="not-assessed">Not directly assessed</span>}
                </li>
              );
            })}
          </ul>
        </section>
      )}
      <section className="stack review-section" aria-labelledby="answer-review-heading">
        <div className="panel-heading"><div><h2 id="answer-review-heading">Answer review</h2><p>Compare your answers with the correct options and explanations.</p></div></div>
        {summary.review.map(item => <AnswerReview key={item.id} item={item} />)}
      </section>
      {confirmRetake && <Dialog title="Start a new attempt?" confirmLabel="Retake quiz" onDismiss={() => setConfirmRetake(false)} onConfirm={handleRetake}><p>Your in-progress answers will be cleared. This submitted result stays available until you submit a new attempt.</p></Dialog>}
    </div>
  );
}