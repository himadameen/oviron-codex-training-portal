import { quizQuestions } from "../data/quizQuestions";

export default function QuestionNavigator({
  currentIndex,
  answers,
  onJump,
  onSubmit,
  onRestart,
}) {
  const answeredCount = quizQuestions.filter((q) => answers[q.id]).length;

  return (
    <aside className="quiz-navigator card">
      <h3>Question navigator</h3>
      <p className="muted-sm">Jump to any question before you submit.</p>
      <div className="quiz-nav-grid">
        {quizQuestions.map((q, idx) => {
          const answered = Boolean(answers[q.id]);
          const isCurrent = idx === currentIndex;
          return (
            <button
              key={q.id}
              type="button"
              className={`quiz-nav-cell ${isCurrent ? "current" : ""} ${answered ? "answered" : ""}`}
              onClick={() => onJump(idx)}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>
      <div className="quiz-nav-legend">
        <span>
          <i className="dot unanswered" /> Unanswered
        </span>
        <span>
          <i className="dot answered" /> Answered
        </span>
      </div>
      <button type="button" className="btn btn-accent btn-block" onClick={onSubmit}>
        Submit quiz ✈
      </button>
      <button type="button" className="btn btn-ghost btn-block btn-sm restart-link" onClick={onRestart}>
        ↻ Restart quiz
      </button>
      <p className="quiz-nav-note muted-sm">
        {answeredCount} answered · Unanswered questions earn zero marks.
      </p>
    </aside>
  );
}