import { optionLetters } from '../data/quizQuestions.js';
import CodeExample from './CodeExample.jsx';

export function QuestionPrompt({ question, headingRef, compact = false }) {
  const Heading = compact ? 'h4' : 'h2';
  return (
    <div className="question-prompt">
      {question.context && <p>{question.context}</p>}
      {question.context && question.code && <CodeExample code={question.code} allowCopy={false} />}
      <Heading ref={headingRef} tabIndex={headingRef ? -1 : undefined}>{question.prompt}</Heading>
      {!question.context && question.code && <CodeExample code={question.code} allowCopy={false} />}
    </div>
  );
}

export function OptionText({ question, optionIndex }) {
  const text = question.options[optionIndex];
  return question.codeOptions ? <code className="option-code">{text}</code> : <span>{text}</span>;
}

export default function QuizQuestion({
  question,
  selected,
  onSelect,
  onClear,
  headingRef,
  readOnly = false,
  timer = null,
  lockedLabel = false,
}) {
  return (
    <>
      <div className="question-top">
        <p className="eyebrow section-kicker">{question.title}</p>
        <div className="question-top-meta">
          <span className="badge badge-blue">{question.marks} marks</span>
          {timer}
          {lockedLabel && <span className="badge badge-neutral">Locked</span>}
        </div>
      </div>
      <QuestionPrompt question={question} headingRef={headingRef} />
      <fieldset className="answer-options" disabled={readOnly}>
        <legend className="sr-only">Choose one answer for question {question.id}</legend>
        {question.options.map((option, index) => (
          <label className={`answer-option ${selected === index ? 'is-selected' : ''} ${readOnly ? 'answer-option--locked' : ''}`} key={option}>
            <input
              className="sr-only"
              type="radio"
              name={`question-${question.id}`}
              checked={selected === index}
              disabled={readOnly}
              onChange={() => onSelect(index)}
            />
            <span className="option-letter">{optionLetters[index]}</span>
            <OptionText question={question} optionIndex={index} />
            <span className="radio-indicator" aria-hidden="true" />
          </label>
        ))}
      </fieldset>
      {readOnly && <p className="quiz-review-note">Review only — this answer is locked.</p>}
      {!readOnly && selected != null && <button className="text-button clear-answer" type="button" onClick={onClear}>Clear answer</button>}
    </>
  );
}