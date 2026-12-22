import { ArrowRight, Atom, Calculator, Check, Clock3, GitBranch, GitCompare, HelpCircle, Layers, Sigma, Workflow } from 'lucide-react';
import { Link } from 'react-router';
import { getTopicCuriosity } from '../data/topicCuriosity.js';

const topicIcons = { atom: Atom, layers: Layers, function: Sigma, branch: GitBranch, clock: Clock3, calc: Calculator, workflow: Workflow, compare: GitCompare };
const WELL_TONES = ['blue', 'violet', 'mint', 'amber', 'pink', 'teal', 'violet', 'blue'];

export function wellToneForIndex(index) {
  if (!Number.isFinite(index) || index < 0) return WELL_TONES[0];
  return WELL_TONES[index % WELL_TONES.length];
}

export function TopicIcon({ topic, index }) {
  const Icon = topicIcons[topic.icon];
  const tone = wellToneForIndex(index);
  return <span className={`icon-well well-${tone} topic-icon`}><Icon size={20} /></span>;
}

export default function TopicCard({ topic, index, moduleLabel, complete, nextTopic, isLast }) {
  const label = moduleLabel ?? `Module ${String(index + 1).padStart(2, '0')}`;
  const curiosity = getTopicCuriosity(topic.id);

  return (
    <Link className="card topic-card" to={`/topics/${topic.id}`}>
      <div className="topic-card-top">
        <TopicIcon topic={topic} index={index} />
        {complete ? (
          <span className="badge badge-green"><Check size={13} /> Reviewed</span>
        ) : (
          <span className="eyebrow">{label}</span>
        )}
      </div>
      <h2>{topic.title}</h2>
      <p>{topic.summary}</p>

      {curiosity?.think && (
        <div className={`topic-card-think${complete ? ' topic-card-think--done' : ''}`}>
          <p className="topic-card-think__label">
            {!complete && <HelpCircle size={15} aria-hidden />}
            {complete ? 'Looking back' : 'What do you think?'}
          </p>
          <p className="topic-card-think__text">{curiosity.think}</p>
        </div>
      )}

      {curiosity && (
        <div className="topic-card-next">
          <p className="topic-card-next__label">What might come next?</p>
          <p className="topic-card-next__text">
            {isLast ? (
              <>
                Last revision module—then try the <strong>shopping cart demo</strong>.
                {curiosity.nextTease ? ` ${curiosity.nextTease}` : ''}
              </>
            ) : (
              <>
                <strong>{nextTopic?.shortTitle ?? nextTopic?.title}</strong>
                {curiosity.nextTease ? ` — ${curiosity.nextTease}` : ''}
              </>
            )}
          </p>
        </div>
      )}

      <div className="topic-card-footer">
        <span><Clock3 size={15} /> {topic.minutes} min</span>
        <span>Open module <ArrowRight size={16} /></span>
      </div>
    </Link>
  );
}