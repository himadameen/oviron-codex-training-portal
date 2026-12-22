import { ArrowRight, ClipboardList, Lock, Sparkles, Workflow } from 'lucide-react';
import { Link } from 'react-router';
import TrainingSeriesOverview, { SeriesCuriosityCard } from '../components/TrainingSeriesOverview.jsx';
import { getQuizProgress } from '../utils/storage.js';
import {
  formatQuizStatus,
  getQuizStatus,
  isQuizStartable,
  sortedQuizCatalog,
} from '../utils/quizRegistry.js';

function statusCopy(status) {
  switch (status) {
    case 'available':
      return 'Ready to attempt — topics from completed training parts.';
    case 'resume':
      return 'Resume your attempt';
    case 'completed':
      return 'Submitted — view or retake anytime.';
    case 'locked':
      return 'This quiz is not open yet. Check the training series for when it unlocks.';
    case 'series-in-progress':
      return 'Part 4 is in progress across the series. This quiz opens when that part is ready.';
    case 'upcoming':
      return 'Coming soon in the training series';
    default:
      return '';
  }
}

function QuizBadge({ status }) {
  if (status === 'series-in-progress') {
    return (
      <span className="quiz-catalog-badge progress">
        <Workflow size={15} /> In progress
      </span>
    );
  }
  if (!isQuizStartable(status)) {
    return (
      <span className="quiz-catalog-badge muted">
        <Lock size={15} /> {status === 'upcoming' ? 'Upcoming' : 'Locked'}
      </span>
    );
  }
  return (
    <span className="quiz-catalog-badge live">
      <Sparkles size={15} /> Open
    </span>
  );
}

export default function QuizHub({ progress }) {
  const items = sortedQuizCatalog();

  return (
    <>
      <div className="page-heading quiz-hub-heading">
        <div className="quiz-hub-heading__copy">
          <p className="eyebrow section-kicker">Knowledge check</p>
          <h1>Training quizzes</h1>
          <p className="quiz-hub-lead">
            One place for every assessment in the series. Start with Quiz 1 (Parts 1–3); later parts appear here as they ship.
          </p>
        </div>
      </div>

      <div className="quiz-hub-layout">
        <div className="quiz-hub-main">
          <ul className="quiz-catalog-list">
            {items.map(item => {
              const quizProg = getQuizProgress(progress, item.id);
              const status = getQuizStatus(item.id, progress.completedTopics, quizProg);
              const startable = isQuizStartable(status);
              const dimmed = !startable && status !== 'series-in-progress';

              return (
                <li key={item.id}>
                  <article
                    className={`card quiz-catalog-card ${startable ? 'quiz-catalog-card--open' : ''} ${dimmed ? 'quiz-catalog-card--locked' : ''} ${status === 'series-in-progress' ? 'quiz-catalog-card--soon' : ''}`}
                  >
                    <div className="quiz-catalog-card__head">
                      <div className="quiz-catalog-card__title-block">
                        <p className="quiz-catalog-kicker">
                          {item.listLabel} — <span>[{item.partsLabel}]</span>
                        </p>
                        <h2>{item.title}</h2>
                      </div>
                      <QuizBadge status={status} />
                    </div>

                    <p className="quiz-catalog-sub">{item.subtitle}</p>

                    {item.topicHighlights?.length > 0 && (
                      <div className="quiz-catalog-topics">
                        <p className="quiz-catalog-topics-label">Topics covered</p>
                        <ul className="quiz-topic-chips" aria-label="Topics covered">
                          {item.topicHighlights.map(topic => (
                            <li key={topic}>{topic}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="quiz-catalog-card__status" role="status">
                      <p className="quiz-catalog-status-label">{formatQuizStatus(status)}</p>
                      <p className="quiz-catalog-status-detail">{statusCopy(status)}</p>
                    </div>

                    {(startable || quizProg.result) && (
                      <footer className="quiz-catalog-card__actions button-group">
                        {startable && (
                          <Link className="button button-primary" to={`/quiz/${item.id}`}>
                            {status === 'resume' ? 'Resume quiz' : status === 'completed' ? 'Retake quiz' : 'Start quiz'}{' '}
                            <ArrowRight size={17} />
                          </Link>
                        )}
                        {quizProg.result && (
                          <Link className="button button-secondary" to={`/results/${item.id}`}>
                            View results
                          </Link>
                        )}
                      </footer>
                    )}
                  </article>
                </li>
              );
            })}
          </ul>

          <section className="card quiz-hub-note">
            <ClipboardList size={20} />
            <p>
              <strong>Quiz 1</strong> rolls up Parts 1–3. Each new training part adds topics — and another row in this quiz list — starting with{' '}
              <strong>Part 4</strong>, then more beyond.
            </p>
          </section>
        </div>

        <aside className="quiz-hub-aside">
          <section className="card series-panel">
            <TrainingSeriesOverview compact showCuriosity={false} />
          </section>
          <SeriesCuriosityCard />
        </aside>
      </div>
    </>
  );
}