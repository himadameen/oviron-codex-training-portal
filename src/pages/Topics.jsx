import { BookOpen, Lightbulb, Sparkles } from 'lucide-react';
import TopicCard from '../components/TopicCard.jsx';
import { revisionHorizon } from '../data/topicCuriosity.js';
import { TOPIC_PARTS, topics, topicsForPart } from '../data/topics.js';

export default function Topics({ completedTopics }) {
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow section-kicker">Revision workspace</p>
          <h1>Training Topics</h1>
          <p className="topics-revision-lead">
            Answer <strong>What do you think?</strong> before you
            open the module—then notice what surprised you.
          </p>
        </div>
      </div>

      {/* <section className="card topics-curiosity-banner" aria-labelledby="topics-curiosity-title">
        <span className="icon-well well-violet topics-curiosity-banner__icon" aria-hidden>
          <Sparkles size={22} />
        </span>
        <div>
          <h2 id="topics-curiosity-title">Curiosity-first revision</h2>
          <p>
            Predict how React behaves, then read the lesson. Wonder how the <strong>next module</strong> connects—
            the path is written to build on your guess.
          </p>
        </div>
      </section> */}

      <section className="card revision-horizon" aria-labelledby="revision-horizon-title">
        <div className="revision-horizon__head">
          <span className="icon-well well-violet" aria-hidden>
            <Sparkles size={18} />
          </span>
          <div>
            <p className="eyebrow section-kicker">Beyond this revision</p>
            <h2 id="revision-horizon-title">{revisionHorizon.title}</h2>
          </div>
        </div>
        <p className="revision-horizon__body">{revisionHorizon.body}</p>
        <p className="revision-horizon__wonder">
          <strong>Wonder:</strong>
          {' '}
          {revisionHorizon.wonder}
        </p>
      </section>

      <p className="topics-grid-hint">
        <Lightbulb size={16} aria-hidden />
        <span>Skim the prompt on a card without opening it—your wrong guesses are as useful as the right ones.</span>
      </p>

      <div className="card curriculum-progress">
        <span className="icon-well well-blue"><BookOpen size={23} /></span>
        <div>
          <strong>Revision progress</strong>
          <small>{completedTopics.length} of {topics.length} modules reviewed</small>
        </div>
        {/* <ProgressBar value={completedTopics.length} max={topics.length} label="Completed revision modules" /> */}
      </div>

      <div className="topics-revision-sections stack">
        {TOPIC_PARTS.map(part => {
          const partTopics = topicsForPart(part.number);
          const partComplete = partTopics.filter(t => completedTopics.includes(t.id)).length;

          return (
            <section
              key={part.number}
              className="topics-revision-part"
              aria-labelledby={`revision-part-${part.number}`}
            >
              <header className="topics-revision-part__head card">
                <div>
                  <p className="eyebrow section-kicker">Part {part.number}</p>
                  <h2 id={`revision-part-${part.number}`}>{part.title}</h2>
                  <p>{part.summary}</p>
                </div>
                <p className="topics-revision-part__stat">
                  {partComplete} / {partTopics.length} reviewed
                </p>
              </header>
              <div className="topics-grid">
                {partTopics.map((topic, indexInPart) => {
                  const globalIndex = topics.findIndex(t => t.id === topic.id);
                  return (
                    <TopicCard
                      key={topic.id}
                      topic={topic}
                      index={globalIndex}
                      moduleLabel={`P${part.number} · ${String(indexInPart + 1).padStart(2, '0')}`}
                      complete={completedTopics.includes(topic.id)}
                      nextTopic={topics[globalIndex + 1] ?? null}
                      isLast={globalIndex === topics.length - 1}
                    />
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}