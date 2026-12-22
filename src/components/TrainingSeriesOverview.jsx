import { Check, CircleDashed, Sparkles } from 'lucide-react';
import { part4Curiosity, seriesHasMorePlanned, seriesPartsCompleted, trainingSeriesParts } from '../data/trainingSeries.js';

function PartStatusIcon({ status }) {
  if (status === 'completed') {
    return (
      <span className="series-timeline-icon series-timeline-icon--done" aria-hidden>
        <Check size={14} strokeWidth={3} />
      </span>
    );
  }
  if (status === 'in-progress') {
    return <span className="series-timeline-icon series-timeline-icon--live" aria-hidden><span className="series-pulse" /></span>;
  }
  return (
    <span className="series-timeline-icon series-timeline-icon--idle" aria-hidden>
      <CircleDashed size={14} />
    </span>
  );
}

export function SeriesCuriosityCard({ className = '' }) {
  return (
    <section className={`card series-curiosity ${className}`.trim()} aria-labelledby="series-curiosity-title">
      <div className="series-curiosity-head">
        <span className="series-curiosity-badge">
          <Sparkles size={15} /> In progress
        </span>
        <p className="eyebrow section-kicker">React JS Training Series</p>
        <h2 id="series-curiosity-title">{part4Curiosity.title}</h2>
        <p className="series-curiosity-hook">{part4Curiosity.hook}</p>
      </div>
      <ul className="series-curiosity-list">
        {part4Curiosity.bullets.map(line => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <p className="series-curiosity-foot">
        <strong>Quiz 2</strong> unlocks when Part 4 wraps — and more quizzes join the list as new parts ship.
      </p>
    </section>
  );
}

export default function TrainingSeriesOverview({ showCuriosity = true, compact = false }) {
  const done = seriesPartsCompleted();

  return (
    <div className={`series-overview ${compact ? 'series-overview--compact' : ''}`.trim()}>
      <div className="series-overview-head">
        <p className="eyebrow section-kicker">Series progress</p>
        <h2 className="series-overview-title">
          <span className="series-overview-stat">{done}</span> training parts completed
        </h2>
        <p className="series-overview-lead">
          <strong>Quiz 1</strong> (Parts 1–3) is open anytime. This portal is your Part 3 session;{' '}
          <strong>Part 4</strong> is in progress{seriesHasMorePlanned() ? ', with more chapters planned' : ''}.
        </p>
      </div>

      <ol className="series-timeline" aria-label="Training series parts">
        {trainingSeriesParts.map(part => (
          <li
            key={part.isMeta ? 'more' : part.number}
            className={`series-timeline-item series-timeline-item--${part.status} ${part.isMeta ? 'series-timeline-item--meta' : ''}`}
          >
            <PartStatusIcon status={part.status} />
            <div className="series-timeline-body">
              <p className="series-timeline-label">
                {part.isMeta ? 'Next in series' : `Part ${part.number}`}
                {part.status === 'in-progress' && <span className="series-inline-badge">In progress</span>}
                {part.status === 'completed' && <span className="series-inline-badge series-inline-badge--done">Completed</span>}
                {part.isMeta && <span className="series-inline-badge">Planned</span>}
              </p>
              <strong>{part.shortTitle}</strong>
              <p>{part.summary}</p>
              {part.quizLabel && (
                <small className="series-quiz-map">
                  Assessment · <span>{part.quizLabel}</span>
                </small>
              )}
            </div>
          </li>
        ))}
      </ol>

      {showCuriosity && <SeriesCuriosityCard className="series-curiosity--nested" />}
    </div>
  );
}