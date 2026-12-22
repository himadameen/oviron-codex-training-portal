import { ArrowLeft, ArrowRight, Check, ClipboardList, Clock3, Info, Lock, RotateCcw, Send, Target } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import Dialog from '../components/Dialog.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import QuizQuestion from '../components/QuizQuestion.jsx';
import { getQuizCatalogItem } from '../data/quizCatalog.js';
import { createDraft, getQuizProgress } from '../utils/storage.js';
import { getOrderedQuestions } from '../utils/quizOrder.js';
import { timeLimitForQuestion } from '../utils/quizTimer.js';
import { getQuizPack, isQuizUnlocked } from '../utils/quizRegistry.js';

function QuizIntro({ catalog, pack, result, onStart }) {
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');

  function start(event) {
    event.preventDefault();
    onStart(createDraft(name, catalog.id, department));
  }

  return (
    <div className="quiz-intro-grid">
      <section className="card quiz-intro">
        <span className="icon-well well-blue"><ClipboardList size={24} /></span>
        <p className="quiz-catalog-kicker">{catalog.listLabel} — {catalog.partsLabel}</p>
        <h2>Ready to begin?</h2>
        <p>
          {pack.title}. Questions are shuffled each time you start or refresh. You get{' '}
          <strong>30 seconds</strong> per 2-mark question and <strong>40 seconds</strong> per 4-mark question.
        </p>
        <div className="quiz-facts">
          <span><ClipboardList size={17} /> {pack.questions.length} questions</span>
          <span><Target size={18} /> {pack.totalMarks} total marks</span>
          <span><Clock3 size={17} /> Timed per question</span>
        </div>
        <form onSubmit={start}>
          <div className="quiz-intro-fields">
            <div>
              <label htmlFor="trainee-name">Full name</label>
              <input
                id="trainee-name"
                required
                type="text"
                value={name}
                onChange={event => setName(event.target.value)}
                maxLength={80}
                placeholder="Enter your name"
                autoComplete="name"
              />
            </div>
            <div>
              <label htmlFor="trainee-dept">Dept</label>
              <input
                id="trainee-dept"
                required
                type="text"
                value={department}
                onChange={event => setDepartment(event.target.value)}
                maxLength={80}
                placeholder="e.g. Engineering, QA, L&D"
                autoComplete="organization"
              />
            </div>
          </div>
          <p className="form-help">Topic revision stays in this browser. Your name, department, and score are saved when you submit.</p>
          <div className="button-group">
            <button type="submit" className="button button-primary">Start Quiz <ArrowRight size={17} /></button>
            {result && <Link className="button button-secondary" to={`/results/${catalog.id}`}>View last result</Link>}
            <Link className="button button-secondary" to="/quiz">All quizzes</Link>
          </div>
        </form>
      </section>
      <aside className="card quiz-guide">
        <h2>How it works</h2>
        <ul>
          <li><span>01</span><div><strong>Timed questions</strong><p>When time runs out, the quiz moves on. Pick an option before Next to lock your answer.</p></div></li>
          <li><span>02</span><div><strong>Locked after Next</strong><p>Previous questions are review-only — you cannot change a locked answer.</p></div></li>
          <li><span>03</span><div><strong>Fresh order</strong><p>Question order changes whenever you start again or reload the quiz page.</p></div></li>
        </ul>
      </aside>
    </div>
  );
}

function QuestionTimer({ secondsLeft, total }) {
  const urgent = secondsLeft <= 10;
  return (
    <span className={`quiz-question-timer ${urgent ? 'quiz-question-timer--urgent' : ''}`} role="timer" aria-live="polite">
      <Clock3 size={14} aria-hidden />
      <span className="quiz-question-timer__value">{secondsLeft}s</span>
      <span className="sr-only"> of {total} seconds</span>
    </span>
  );
}

function ActiveQuiz({ catalog, pack, draft, submitting, onUpdate, onSubmit }) {
  const headingRef = useRef(null);
  const draftRef = useRef(draft);
  const [dialog, setDialog] = useState(null);
  const ordered = getOrderedQuestions(pack, draft.questionOrder);
  const question = ordered[draft.position];
  const lockedIds = draft.lockedIds ?? [];
  const isCurrentLocked = lockedIds.includes(question.id);
  const currentAnswered = draft.answers[question.id] != null;
  const answerCount = Object.keys(draft.answers).length;
  const unanswered = ordered.length - answerCount;
  const timeLimit = timeLimitForQuestion(question.marks);
  const [secondsLeft, setSecondsLeft] = useState(timeLimit);

  draftRef.current = draft;

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [question.id]);

  const lockCurrentAndAdvance = useCallback((openSubmitOnLast = false) => {
    const current = draftRef.current;
    const questions = getOrderedQuestions(pack, current.questionOrder);
    const active = questions[current.position];
    if (!active) return;

    const nextLocked = [...new Set([...(current.lockedIds ?? []), active.id])];
    const atLast = current.position + 1 >= questions.length;

    if (atLast) {
      onUpdate({ ...current, lockedIds: nextLocked });
      if (openSubmitOnLast) setDialog('submit');
      return;
    }

    onUpdate({
      ...current,
      lockedIds: nextLocked,
      position: current.position + 1,
    });
    window.scrollTo(0, 0);
  }, [onUpdate, pack]);

  useEffect(() => {
    setSecondsLeft(timeLimit);
    if (isCurrentLocked) return undefined;

    let remaining = timeLimit;
    const interval = window.setInterval(() => {
      remaining -= 1;
      setSecondsLeft(remaining);
      if (remaining <= 0) {
        window.clearInterval(interval);
        lockCurrentAndAdvance(true);
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [question.id, draft.position, timeLimit, isCurrentLocked, lockCurrentAndAdvance]);

  function isLocked(id) {
    return lockedIds.includes(id);
  }

  function jump(target) {
    if (target === draft.position) return;
    const targetQuestion = ordered[target];
    const stepForwardWhileReviewing = isCurrentLocked && target === draft.position + 1;
    if (target < draft.position || isLocked(targetQuestion.id) || stepForwardWhileReviewing) {
      onUpdate({ ...draft, position: target });
      window.scrollTo(0, 0);
    }
  }

  function goNext() {
    if (!currentAnswered || isCurrentLocked) return;
    lockCurrentAndAdvance(true);
  }

  function goPrevious() {
    if (draft.position === 0) return;
    onUpdate({ ...draft, position: draft.position - 1 });
    window.scrollTo(0, 0);
  }

  function selectAnswer(selected) {
    if (isCurrentLocked) return;
    onUpdate({ ...draft, answers: { ...draft.answers, [question.id]: selected } });
  }

  return (
    <div className="quiz-grid">
      <div className="stack">
        <section className="card quiz-progress" aria-label="Quiz progress">
          <p className="quiz-catalog-kicker">{catalog.listLabel} — {catalog.partsLabel}</p>
          <div className="progress-label">
            <strong>Question {draft.position + 1} of {ordered.length}</strong>
            <span aria-live="polite">{answerCount} answered</span>
          </div>
          <ProgressBar value={answerCount} max={ordered.length} label="Answered questions" />
        </section>
        <section className="card quiz-question" aria-label={`Question ${draft.position + 1}`}>
          <QuizQuestion
            key={question.id}
            question={question}
            selected={draft.answers[question.id]}
            headingRef={headingRef}
            readOnly={isCurrentLocked}
            lockedLabel={isCurrentLocked}
            timer={!isCurrentLocked ? <QuestionTimer secondsLeft={secondsLeft} total={timeLimit} /> : null}
            onSelect={selectAnswer}
            onClear={() => {
              if (isCurrentLocked) return;
              const answers = { ...draft.answers };
              delete answers[question.id];
              onUpdate({ ...draft, answers });
            }}
          />
          <div className="quiz-buttons">
            <button className="button button-secondary" type="button" disabled={draft.position === 0} onClick={goPrevious}>
              <ArrowLeft size={17} /> Previous
            </button>
            {draft.position + 1 < ordered.length ? (
              <button
                className="button button-primary"
                type="button"
                disabled={!isCurrentLocked && !currentAnswered}
                onClick={() => (isCurrentLocked ? jump(draft.position + 1) : goNext())}
              >
                Next <ArrowRight size={17} />
              </button>
            ) : (
              <button
                className="button button-primary"
                type="button"
                disabled={!isCurrentLocked && !currentAnswered}
                onClick={() => (isCurrentLocked ? setDialog('submit') : goNext())}
              >
                Submit quiz <Send size={16} />
              </button>
            )}
          </div>
        </section>
      </div>
      <aside className="card quiz-navigator">
        <h2>Question navigator</h2>
        <p>Jump back to locked questions for review. Forward only after you answer or time runs out.</p>
        <div className="question-index">
          {ordered.map((item, index) => {
            const answered = draft.answers[item.id] != null;
            const isCurrent = index === draft.position;
            const itemLocked = isLocked(item.id);
            const navDisabled = !isCurrent && index > draft.position && !itemLocked;
            return (
              <button
                type="button"
                key={item.id}
                disabled={navDisabled}
                aria-current={isCurrent ? 'step' : undefined}
                aria-label={`Question ${index + 1}, ${answered ? 'answered' : 'unanswered'}${itemLocked ? ', locked' : ''}`}
                className={`${answered ? 'answered' : ''} ${isCurrent ? 'is-current' : ''} ${itemLocked ? 'locked' : ''}`.trim()}
                onClick={() => jump(index)}
              >
                {index + 1}
              </button>
            );
          })}
        </div>
        <div className="navigator-key">
          <span><i /> Open</span>
          <span><Check size={13} /> Answered</span>
          <span><Lock size={12} /> Locked</span>
        </div>
        <button className="button button-primary submit-side" type="button" onClick={() => setDialog('submit')}>Submit quiz <Send size={16} /></button>
        <button className="text-button restart-button" type="button" onClick={() => setDialog('restart')}><RotateCcw size={15} /> Restart quiz</button>
        <p className="quiz-tip" role="status">
          <Info size={16} />
          {isCurrentLocked
            ? 'Review mode — use Previous or the navigator to see locked answers.'
            : currentAnswered
              ? 'Click Next to lock this answer, or wait for the timer to move on.'
              : 'Select an answer or wait for the timer — then you move to the next question.'}
        </p>
      </aside>
      {dialog === 'submit' && (
        <Dialog title="Submit your assessment?" confirmLabel="Confirm submission" confirmDisabled={submitting} onDismiss={() => setDialog(null)} onConfirm={onSubmit}>
          <p>{unanswered === 0 ? 'You’ve answered every question.' : `You have ${unanswered} unanswered ${unanswered === 1 ? 'question' : 'questions'}.`}</p>
          <p>After submitting, you can review your score and explanations, but you can’t change this attempt.</p>
        </Dialog>
      )}
      {dialog === 'restart' && (
        <Dialog title="Restart this attempt?" confirmLabel="Confirm restart" onDismiss={() => setDialog(null)} onConfirm={() => { setDialog(null); onUpdate(createDraft(draft.name, catalog.id, draft.department ?? '')); window.scrollTo(0, 0); }}>
          <p>This clears your answers, reshuffles questions, and resets timers. Any previously submitted result stays saved.</p>
        </Dialog>
      )}
    </div>
  );
}

function LockedQuiz({ catalog }) {
  return (
    <section className="card empty-panel">
      <span className="icon-well well-violet"><Lock size={24} /></span>
      <h2>{catalog.listLabel} is locked</h2>
      <p>This assessment is not open yet. Return to the quiz list to see what is available now.</p>
      <div className="button-group">
        <Link className="button button-primary" to="/quiz">Back to quiz list</Link>
      </div>
    </section>
  );
}

export default function Quiz({ progress, submitting, onUpdateQuiz, onSubmit }) {
  const { quizId } = useParams();
  const catalog = getQuizCatalogItem(quizId);
  const pack = getQuizPack(quizId);
  const unlocked = catalog && isQuizUnlocked(quizId, progress.completedTopics);
  const { draft, result } = getQuizProgress(progress, quizId);

  if (!catalog || !pack) {
    return <Navigate to="/quiz" replace />;
  }

  if (!unlocked) {
    return (
      <>
        <div className="page-heading"><div><p className="eyebrow section-kicker">Knowledge check</p><h1>{catalog.title}</h1></div></div>
        <LockedQuiz catalog={catalog} />
      </>
    );
  }

  function handleUpdate(nextDraft) {
    onUpdateQuiz(quizId, nextDraft);
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow section-kicker">{catalog.listLabel} — {catalog.partsLabel}</p>
          <h1>{pack.title}</h1>
          <p>{draft ? `${pack.questions.length} questions · timed · order shuffled on each visit` : 'Answer under the clock — questions are shuffled every time you start.'}</p>
        </div>
        <Link className="text-link" to="/quiz">← All quizzes</Link>
      </div>
      {draft ? (
        <ActiveQuiz catalog={catalog} pack={pack} draft={draft} submitting={submitting} onUpdate={handleUpdate} onSubmit={() => onSubmit(quizId)} />
      ) : (
        <QuizIntro catalog={catalog} pack={pack} result={result} onStart={handleUpdate} />
      )}
    </>
  );
}