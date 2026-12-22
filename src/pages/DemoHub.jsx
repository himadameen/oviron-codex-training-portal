import { ArrowRight, Blocks, FlaskConical, Lock, ShoppingCart, Sparkles } from 'lucide-react';
import { Link } from 'react-router';
import { sortedDemoCatalog } from '../data/demoCatalog.js';

export default function DemoHub() {
  const items = sortedDemoCatalog();
  const liveItems = items.filter(item => item.status === 'live');
  const upcomingItems = items.filter(item => item.status !== 'live');

  return (
    <>
      <div className="page-heading quiz-hub-heading">
        <div className="quiz-hub-heading__copy">
          <p className="eyebrow section-kicker">Hands-on practice</p>
          <h1>Demo</h1>
          <p className="quiz-hub-lead">
            Interactive labs tied to the training series. Open a demo, change the code paths, and compare patterns side by side.
          </p>
        </div>
      </div>

      {/* <div className="demo-hub-stats" aria-label="Demo library summary">
        <div className="demo-hub-stat card">
          <strong>{liveItems.length}</strong>
          <span>Live lab{liveItems.length === 1 ? '' : 's'}</span>
        </div>
        <div className="demo-hub-stat card">
          <strong>{upcomingItems.length}</strong>
          <span>Coming soon</span>
        </div>
      </div> */}

      <div className="demo-hub-layout">
        <div className="demo-hub-main stack">
          {liveItems.map(item => (
            <article key={item.id} className="card demo-featured">
              <span className="icon-well well-violet demo-featured__icon" aria-hidden>
                <ShoppingCart size={28} />
              </span>
              <div className="demo-featured__copy">
                <div className="demo-featured__head">
                  <p className="quiz-catalog-kicker">{item.listLabel}</p>
                  <span className="quiz-catalog-badge live">
                    <Sparkles size={15} /> Open now
                  </span>
                </div>
                <h2>{item.title}</h2>
                <p className="demo-featured__sub">{item.subtitle}</p>
                {item.topicHighlights?.length > 0 && (
                  <div className="quiz-catalog-topics demo-featured__topics">
                    <p className="quiz-catalog-topics-label">You will practice</p>
                    <ul className="quiz-topic-chips" aria-label="Topics">
                      {item.topicHighlights.map(topic => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              {item.slug && (
                <div className="demo-featured__cta">
                  <Link className="button button-primary" to={`/demo/${item.slug}`}>
                    Open demo <ArrowRight size={17} />
                  </Link>
                  <p className="demo-featured__cta-hint">Runs in this browser — progress stays local.</p>
                </div>
              )}
            </article>
          ))}

          {upcomingItems.length > 0 && (
            <section aria-labelledby="demo-upcoming-title">
              <h2 id="demo-upcoming-title" className="demo-section-title">
                On the roadmap
              </h2>
              <ul className="demo-teaser-list">
                {upcomingItems.map(item => (
                  <li key={item.id}>
                    <article className="card demo-teaser">
                      <div className="demo-teaser__head">
                        <span className="icon-well well-amber demo-teaser__icon" aria-hidden>
                          <FlaskConical size={20} />
                        </span>
                        <div>
                          <p className="quiz-catalog-kicker">{item.listLabel}</p>
                          <h3>{item.title}</h3>
                        </div>
                        <span className="quiz-catalog-badge muted">
                          <Lock size={15} /> Coming soon
                        </span>
                      </div>
                      <p className="demo-teaser__sub">{item.subtitle}</p>
                      {item.topicHighlights?.length > 0 && (
                        <ul className="quiz-topic-chips demo-teaser__chips" aria-label="Planned topics">
                          {item.topicHighlights.map(topic => (
                            <li key={topic}>{topic}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="demo-hub-aside stack">
          <section className="card demo-guide">
            <h2><FlaskConical size={20} /> How demos work</h2>
            <ul>
              <li>
                <span>01</span>
                <div>
                  <strong>Learn, then try</strong>
                  <p>Revision topics explain the ideas; demos let you click through real state changes.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <strong>Compare patterns</strong>
                  <p>Shopping Cart switches between useState and useReducer on the same UI.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <strong>Grows with the series</strong>
                  <p>New labs land here as Parts 4+ ship — same menu, no new URLs to remember.</p>
                </div>
              </li>
            </ul>
            <Link className="button button-soft button-block" to="/topics">
              Review training topics <ArrowRight size={16} />
            </Link>
          </section>

          {/* <section className="card quiz-hub-note demo-hub-note">
            <Blocks size={20} aria-hidden />
            <p>
              The <strong>Demo</strong> menu is your lab library. Bookmark it for practice before quizzes.
            </p>
          </section> */}
        </aside>
      </div>
    </>
  );
}