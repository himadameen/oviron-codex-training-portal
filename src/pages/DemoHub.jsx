import { ArrowRight, Blocks, Lock, Sparkles } from 'lucide-react';
import { Link } from 'react-router';
import { sortedDemoCatalog } from '../data/demoCatalog.js';

export default function DemoHub() {
  const items = sortedDemoCatalog();

  return (
    <>
      <div className="page-heading quiz-hub-heading">
        <div className="quiz-hub-heading__copy">
          <p className="eyebrow section-kicker">Hands-on practice</p>
          <h1>Demo</h1>
          <p className="quiz-hub-lead">
            Try interactive labs that match the training topics. Each demo is listed below — more will be added over time.
          </p>
        </div>
      </div>

      <ul className="quiz-catalog-list demo-catalog-list">
        {items.map(item => {
          const live = item.status === 'live';

          return (
            <li key={item.id}>
              <article className={`card quiz-catalog-card ${live ? 'quiz-catalog-card--open' : 'quiz-catalog-card--locked'}`}>
                <div className="quiz-catalog-card__head">
                  <div className="quiz-catalog-card__title-block">
                    <p className="quiz-catalog-kicker">{item.listLabel}</p>
                    <h2>{item.title}</h2>
                  </div>
                  {live ? (
                    <span className="quiz-catalog-badge live">
                      <Sparkles size={15} /> Open
                    </span>
                  ) : (
                    <span className="quiz-catalog-badge muted">
                      <Lock size={15} /> Coming soon
                    </span>
                  )}
                </div>

                <p className="quiz-catalog-sub">{item.subtitle}</p>

                {item.topicHighlights?.length > 0 && (
                  <div className="quiz-catalog-topics">
                    <p className="quiz-catalog-topics-label">You will practice</p>
                    <ul className="quiz-topic-chips" aria-label="Topics">
                      {item.topicHighlights.map(topic => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {live && item.slug && (
                  <footer className="quiz-catalog-card__actions button-group">
                    <Link className="button button-primary" to={`/demo/${item.slug}`}>
                      Open demo <ArrowRight size={17} />
                    </Link>
                  </footer>
                )}
              </article>
            </li>
          );
        })}
      </ul>

      <section className="card quiz-hub-note">
        <Blocks size={20} />
        <p>
          The <strong>Demo</strong> menu is your lab library. New entries appear here as we publish more exercises for the React JS Training Series.
        </p>
      </section>
    </>
  );
}