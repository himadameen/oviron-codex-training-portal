import { ArrowRight, BookOpen, Check, ChevronRight, ClipboardList, Clock3, Code2, GraduationCap, Play, ShoppingCart, Target } from 'lucide-react';
import { Link } from 'react-router';
import ProgressBar from '../components/ProgressBar.jsx';
import { TopicIcon } from '../components/TopicCard.jsx';
import { topics } from '../data/topics.js';
import TrainingSeriesOverview, { SeriesCuriosityCard } from '../components/TrainingSeriesOverview.jsx';
import { getQuizProgress } from '../utils/storage.js';
import { formatQuizStatus, getQuizStatus } from '../utils/quizRegistry.js';

const metrics = [
  { label: 'Revision modules', value: topics.length, Icon: BookOpen, color: 'blue' },
  { label: 'Parts in Quiz 1', value: 3, Icon: GraduationCap, color: 'violet' },
  { label: 'Part 4 status', value: 'In progress', Icon: Target, color: 'mint' },
  { label: 'Session Duration', value: '45', unit: 'min', Icon: Clock3, color: 'amber' },
];

function ReactDiagram() {
  return (
    <div className="hero-art" aria-hidden="true">
      <span className="art-chip art-chip-top"><Code2 size={19} /></span>
      <svg viewBox="0 0 340 262" className="react-diagram" fill="none">
        <circle cx="170" cy="131" r="112" stroke="#37517c" strokeDasharray="3 7" />
        <circle cx="170" cy="131" r="121" stroke="#203657" />
        <path d="M170 8v24m0 198v24M46 131h22m204 0h22" stroke="#395780" />
        <g stroke="#72aefc" strokeWidth="2.6">
          <ellipse cx="170" cy="131" rx="89" ry="34" />
          <ellipse cx="170" cy="131" rx="89" ry="34" transform="rotate(60 170 131)" />
          <ellipse cx="170" cy="131" rx="89" ry="34" transform="rotate(120 170 131)" />
        </g>
        <circle cx="170" cy="131" r="12" fill="#88c6ff" />
        <circle cx="241" cy="110" r="4" fill="#b9dcff" />
        <circle cx="119" cy="193" r="3.5" fill="#b9dcff" />
        <circle cx="124" cy="37" r="2" fill="#a1cfff" />
        <circle cx="273" cy="193" r="2" fill="#a1cfff" />
      </svg>
      <span className="art-chip art-chip-bottom">{'{ state }'}</span>
    </div>
  );
}

export default function Dashboard({ progress }) {
  const { completedTopics } = progress;
  const nextTopic = topics.find(topic => !completedTopics.includes(topic.id));
  const quiz1 = getQuizProgress(progress, 'quiz-1');
  const percent = Math.round(completedTopics.length / topics.length * 100);

  return (
    <>
      <div className="page-heading dashboard-heading">
        <div>
          <h1>Training Dashboard</h1>
          <p>
            Part 3 state management here — <strong>Quiz 1</strong> covers Parts 1–3 and is ready to start; later parts add more quizzes to the list.
          </p>
        </div>
        <span className="audience-tag"><GraduationCap size={19} /> Junior React Developers</span>
      </div>
      <section className="hero" aria-labelledby="course-title">
        <div className="hero-content">
          <p className="hero-kicker"><span /> REACT JS TRAINING SERIES</p>
          <h2 id="course-title">Fundamentals of<br />React JS <span>— Part 3</span></h2>
          <p className="hero-subtitle">React State Management — State Updates, Re-rendering, and useReducer</p>
          <div className="button-group hero-actions">
            <Link className="button button-primary" to={nextTopic ? `/topics/${nextTopic.id}` : '/topics'}><Play size={16} /> {completedTopics.length === 0 ? 'Start Learning' : nextTopic ? 'Continue Learning' : 'Review Topics'}</Link>
            <Link className="button button-hero" to="/quiz"><ClipboardList size={17} /> View quizzes</Link>
          </div>
          <div className="trainer"><span className="trainer-avatar">HA</span><span><strong>Himmad Ameen</strong><small>Senior Full Stack Engineer</small></span></div>
        </div>
        <ReactDiagram />
      </section>

      <div className="metrics-grid" aria-label="Training at a glance">
        {metrics.map(({ label, value, unit, Icon, color }) => (
          <div className="card metric" key={label}>
            <span className={`icon-well well-${color}`}><Icon size={21} /></span>
            <div><span className="metric-label">{label}</span><strong style={{ fontSize: '1rem' }}  >{value} {unit && <small> {unit}</small>}</strong></div>
          </div>
        ))}
      </div>

      <div className="dashboard-series-row">
        <section className="card dashboard-panel series-panel-dashboard">
          <TrainingSeriesOverview compact showCuriosity={false} />
        </section>
        <SeriesCuriosityCard className="series-curiosity-dashboard" />
      </div>

      <div className="dashboard-grid">
        <section className="card dashboard-panel" aria-labelledby="modules-heading">
          <div className="panel-heading">
            <div><h2 id="modules-heading">Training Modules</h2><p>Build your understanding one topic at a time.</p></div>
            <Link className="text-link" to="/topics">View all <ArrowRight size={16} /></Link>
          </div>
          <div className="module-preview">
            {topics.slice(0, 4).map((topic, index) => (
              <Link to={`/topics/${topic.id}`} className="module-row" key={topic.id}>
                <TopicIcon topic={topic} index={index} />
                <div><strong>{topic.shortTitle}</strong><small>Module {String(index + 1).padStart(2, '0')} <span>·</span> {topic.minutes} min</small></div>
                {completedTopics.includes(topic.id) ? <span className="module-complete" aria-label="Complete"><Check size={17} /></span> : <ChevronRight className="row-arrow" size={18} />}
              </Link>
            ))}
          </div>
        </section>

        <div className="dashboard-side">
          <section className="card dashboard-panel" aria-labelledby="progress-heading">
            <div className="panel-heading"><div><h2 id="progress-heading">Your Progress</h2><p>Track your learning and assessment.</p></div></div>
            <div className="progress-label"><strong>Learning progress</strong><strong className="blue-text">{percent}%</strong></div>
            <ProgressBar value={completedTopics.length} max={topics.length} label="Completed training modules" />
            <p className="progress-caption">{completedTopics.length} of {topics.length} modules completed</p>
            <Link to="/quiz" className="status-tile">
              <span className="icon-well well-violet"><ClipboardList size={19} /></span>
              <span>
                <strong>Training quizzes</strong>
                <small>
                  Quiz 1 [P1–3] · {formatQuizStatus(getQuizStatus('quiz-1', completedTopics, quiz1))}
                  {' · Quiz 2 Part 4 in progress · more quizzes coming'}
                </small>
              </span>
              <ChevronRight className="row-arrow" size={16} />
            </Link>
          </section>
          <Link to="/demo" className="card lab-link">
            <span className="icon-well well-blue"><ShoppingCart size={21} /></span>
            <span><strong>Demo labs</strong><small>Shopping cart and more hands-on exercises.</small></span><ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </>
  );
}