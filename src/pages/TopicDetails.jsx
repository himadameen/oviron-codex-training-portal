import { ArrowLeft, ArrowRight, Check, CircleHelp, Clock3, Compass, Lightbulb, Sparkles, Target } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router';
import CodeExample from '../components/CodeExample.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { TopicIcon } from '../components/TopicCard.jsx';
import { getTopicCuriosity } from '../data/topicCuriosity.js';
import { topics, topicsForPart } from '../data/topics.js';

function CuriosityBlock({ title, body, hint, icon: Icon }) {
  return (
    <div className="topic-curiosity__block">
      <h3 className="topic-curiosity__block-title">
        {Icon ? <Icon size={18} aria-hidden /> : null}
        {title}
      </h3>
      <p>{body}</p>
      {hint ? <p className="topic-curiosity__hint">{hint}</p> : null}
    </div>
  );
}

function KnowledgeCheck({ check }) {
  const [answer, setAnswer] = useState(null);

  return (
    <section className="card lesson-section knowledge-check" id="knowledge-check">
      <h2><CircleHelp size={22} /> Quick knowledge check</h2>
      <p>{check.prompt}</p>
      <div className="check-options">
        {check.options.map((option, index) => (
          <button className="check-option" type="button" key={option} aria-pressed={answer === index} onClick={() => setAnswer(index)}>
            <span className="option-letter">{index === 0 ? 'A' : 'B'}</span>{option}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {answer !== null && <div className={`feedback ${answer === check.correct ? 'feedback-correct' : 'feedback-wrong'}`}><strong>{answer === check.correct ? 'Correct!' : 'Not quite.'}</strong> {check.explanation}</div>}
      </div>
    </section>
  );
}

function ComparisonTable({ rows }) {
  return (
    <div className="table-wrap" tabIndex={0} aria-label="Hook comparison table">
      <table>
        <thead><tr><th scope="col">Category</th><th scope="col">useState</th><th scope="col">useReducer</th></tr></thead>
        <tbody>{rows.map(([label, state, reducer]) => <tr key={label}><th scope="row">{label}</th><td>{state}</td><td>{reducer}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

export default function TopicDetails({ completedTopics, onToggleTopic }) {
  const { topicId } = useParams();
  const index = topics.findIndex(topic => topic.id === topicId);
  const topic = topics[index];
  const nextTopic = topics[index + 1];
  const complete = completedTopics.includes(topicId);
  const partTopics = topic ? topicsForPart(topic.part) : [];
  const indexInPart = topic ? partTopics.findIndex(item => item.id === topicId) : -1;
  const curiosity = topic ? getTopicCuriosity(topic.id) : null;

  if (!topic) return <section className="card empty-panel"><h1>Module not found</h1><p>Choose a revision module from Parts 1–3.</p><Link className="button button-primary" to="/topics">Back to Training Topics</Link></section>;

  return (
    <>
      <Link className="text-link back-link" to="/topics"><ArrowLeft size={17} /> All training topics</Link>
      <header className="card topic-header">
        <TopicIcon topic={topic} index={index} />
        <div className="topic-header-copy">
          <div className="topic-meta">
            <span className="eyebrow">
              Part {topic.part} · Module {String(indexInPart + 1).padStart(2, '0')} / {String(partTopics.length).padStart(2, '0')}
              {' '}
              <span className="topic-meta__overall">(#{String(index + 1).padStart(2, '0')} overall)</span>
            </span>
            <span><Clock3 size={15} /> {topic.minutes} min</span>
          </div>
          <h1>{topic.title}</h1><p>{topic.summary}</p>
        </div>
        {complete && <span className="badge badge-green"><Check size={15} /> Reviewed</span>}
      </header>

      {curiosity && (
        <section className="card topic-curiosity" id="curiosity" aria-labelledby="topic-curiosity-title">
          <div className="topic-curiosity__head">
            <span className="icon-well well-violet" aria-hidden><Sparkles size={20} /></span>
            <div>
              <h2 id="topic-curiosity-title">Pause and predict</h2>
              <p className="topic-curiosity__status-line">
                Guess before you scroll—then check the lesson and see what React actually does.
              </p>
            </div>
          </div>
          <div className="topic-curiosity__grid">
            <CuriosityBlock
              title="What do you think?"
              body={curiosity.think}
              hint="One sentence is enough. Wrong predictions are data."
            />
            <CuriosityBlock
              title="What might come next?"
              icon={Compass}
              body={
                nextTopic ? (
                  <>
                    After this module, you&apos;ll open <strong>{nextTopic.shortTitle ?? nextTopic.title}</strong>.
                    {' '}
                    {curiosity.nextTease}
                  </>
                ) : (
                  <>You&apos;re at the end of Parts 1–3 revision. {curiosity.nextTease}</>
                )
              }
              hint="Each module is a stepping stone—notice what this one sets up."
            />
          </div>
        </section>
      )}

      <div className="detail-grid">
        <div className="stack">
          <section className="card lesson-section" id="concept">
            <div className="objective"><Target size={22} /><div><strong>Learning objective</strong><p>{topic.objective}</p></div></div>
            <h2>The concept</h2>
            {topic.explanation.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {topic.comparison && <ComparisonTable rows={topic.comparison} />}
          </section>
          <section className="card lesson-section" id="example">
            <h2>Practical example</h2>
            {topic.examples.map(example => <CodeExample key={`${topic.id}-${example.name}`} {...example} />)}
            <div className="expected-output"><strong>Expected behavior</strong><p>{topic.behavior}</p></div>
          </section>
          <section className="card lesson-section" id="apply">
            <h2>Common mistakes</h2><ul>{topic.mistakes.map(mistake => <li key={mistake}>{mistake}</li>)}</ul>
            <div className="real-world"><Lightbulb size={20} /><div><strong>Real-world use case</strong><p>{topic.useCase}</p></div></div>
          </section>
          <KnowledgeCheck key={topic.id} check={topic.check} />
          <div className="lesson-actions button-group">
            <button type="button" className={`button ${complete ? 'button-secondary' : 'button-primary'}`} onClick={() => onToggleTopic(topicId)}><Check size={18} />{complete ? 'Mark as incomplete' : 'Mark as complete'}</button>
            <Link className="button button-secondary" to={nextTopic ? `/topics/${nextTopic.id}` : '/demo/shopping-cart'}>{nextTopic ? 'Next module' : 'Try the shopping cart demo'} <ArrowRight size={17} /></Link>
          </div>
        </div>
        <aside className="card detail-aside">
          <h2>In this module</h2>
          <nav aria-label="In this module">
            {curiosity && <a href="#curiosity">Pause and predict</a>}
            <a href="#concept">The concept</a>
            <a href="#example">Practical example</a>
            <a href="#apply">Common mistakes &amp; use case</a>
            <a href="#knowledge-check">Knowledge check</a>
          </nav>
          <div className="aside-progress"><strong>Course progress</strong><ProgressBar value={completedTopics.length} max={topics.length} label="Completed training modules" /><small>{completedTopics.length} of {topics.length} completed</small></div>
        </aside>
      </div>
    </>
  );
}