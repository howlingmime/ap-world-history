// The four timed sections of the practice exam. Each section is controlled by
// PracticeExam, which owns the saved state and the timer.
import { units } from '../data/units';
import { countCitedDocuments } from '../data/dbqs';
import { getPrompt, splitSaqParts, SAQ_PARTS } from '../data/practiceExam';

const words = (text) => (text.trim() ? text.trim().split(/\s+/).length : 0);

function confirmFinish(missing, what) {
  const note = missing > 0 ? `You have ${missing} ${what}. ` : '';
  return window.confirm(`${note}Finish this section? You can't come back to it.`);
}

export function McqSection({ items, answers, flagged, index, onAnswer, onFlag, onGo, onFinish }) {
  const q = items[index];
  const unit = units.find(u => u.id === q.unit);
  const unanswered = items.filter((_, i) => answers[i] === undefined).length;

  return (
    <div className="exam-mcq">
      {q.stimulus && (
        <div className="stimulus-card" style={{ borderLeftColor: unit?.color }}>
          <div className="stimulus-label">
            Questions {index - q.setIndex + 1}–{index - q.setIndex + q.setSize} refer to this source
          </div>
          <div className="stimulus-title">{q.stimulus.title}</div>
          <div className="stimulus-attribution">{q.stimulus.attribution}</div>
          <blockquote className="stimulus-text">{q.stimulus.text}</blockquote>
        </div>
      )}

      <div className="question-card">
        <div className="question-number exam-question-top">
          <span>Question {index + 1} of {items.length}</span>
          <button
            className={`exam-flag ${flagged[index] ? 'on' : ''}`}
            onClick={() => onFlag(index)}
          >
            {flagged[index] ? '⚑ Flagged' : '⚐ Flag for review'}
          </button>
        </div>
        <h3 className="question-text">{q.question}</h3>
        <div className="options">
          {q.options.map((option, i) => (
            <button
              key={i}
              className={`option ${answers[index] === i ? 'selected' : ''}`}
              onClick={() => onAnswer(index, i)}
            >
              <span className="option-letter">{String.fromCharCode(65 + i)}</span>
              <span className="option-text">{option}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="exam-nav-buttons">
        <button className="btn btn-secondary" onClick={() => onGo(index - 1)} disabled={index === 0}>
          ← Previous
        </button>
        {index < items.length - 1 ? (
          <button className="btn btn-primary" onClick={() => onGo(index + 1)}>Next →</button>
        ) : (
          <button
            className="btn btn-primary"
            onClick={() => confirmFinish(unanswered, unanswered === 1 ? 'unanswered question' : 'unanswered questions') && onFinish()}
          >
            Finish Section
          </button>
        )}
      </div>

      <div className="exam-grid-card">
        <div className="exam-grid-header">
          <span>{items.length - unanswered} of {items.length} answered</span>
          <span className="exam-grid-legend">
            <span className="exam-grid-dot answered" /> answered
            <span className="exam-grid-dot flagged" /> flagged
          </span>
        </div>
        <div className="exam-grid">
          {items.map((_, i) => (
            <button
              key={i}
              className={[
                'exam-grid-cell',
                answers[i] !== undefined && 'answered',
                flagged[i] && 'flagged',
                i === index && 'current'
              ].filter(Boolean).join(' ')}
              onClick={() => onGo(i)}
              aria-label={`Question ${i + 1}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <button
          className="btn btn-secondary exam-grid-finish"
          onClick={() => confirmFinish(unanswered, unanswered === 1 ? 'unanswered question' : 'unanswered questions') && onFinish()}
        >
          Finish Multiple Choice
        </button>
      </div>
    </div>
  );
}

export function SaqStimulus({ stimulus }) {
  if (!stimulus) return null;
  return (
    <div className="stimulus-card exam-saq-stimulus">
      <div className="stimulus-title">{stimulus.title}</div>
      <div className="stimulus-attribution">{stimulus.attribution}</div>
      <blockquote className="stimulus-text">{stimulus.text}</blockquote>
    </div>
  );
}

function SaqCard({ number, prompt, response = {}, onResponse }) {
  const parts = splitSaqParts(prompt.prompt);
  const unit = units.find(u => u.id === prompt.unit);
  return (
    <div className="written-prompt-card exam-saq">
      <div className="written-label">
        Question {number} <span className="exam-period" style={{ color: unit?.color }}>{unit?.period}</span>
      </div>
      <SaqStimulus stimulus={prompt.stimulus} />
      {SAQ_PARTS.map(part => (
        <div key={part} className="exam-saq-part">
          <p className="written-prompt-text"><strong>({part})</strong> {parts[part]}</p>
          <textarea
            className="written-textarea exam-saq-textarea"
            value={response[part] || ''}
            onChange={(e) => onResponse(prompt.id, part, e.target.value)}
            placeholder={`Answer part (${part}) in 2–3 sentences with specific evidence.`}
          />
        </div>
      ))}
    </div>
  );
}

export function SaqSection({ exam, choice, responses, onChoice, onResponse, onFinish }) {
  const { saqIds } = exam;
  const answeredIds = [saqIds[0], saqIds[1], choice !== null ? saqIds[choice] : null].filter(Boolean);
  const blankParts = answeredIds.reduce(
    (n, id) => n + SAQ_PARTS.filter(p => !(responses[id]?.[p] || '').trim()).length,
    0
  ) + (choice === null ? SAQ_PARTS.length : 0);

  return (
    <div className="exam-written">
      <SaqCard number={1} prompt={getPrompt(exam, saqIds[0])} response={responses[saqIds[0]]} onResponse={onResponse} />
      <SaqCard number={2} prompt={getPrompt(exam, saqIds[1])} response={responses[saqIds[1]]} onResponse={onResponse} />

      <div className="exam-choice">
        <h3>Answer EITHER Question 3 or Question 4</h3>
        <div className="exam-choice-options">
          {[2, 3].map(i => {
            const p = getPrompt(exam, saqIds[i]);
            const unit = units.find(u => u.id === p.unit);
            return (
              <button
                key={i}
                className={`exam-choice-option ${choice === i ? 'selected' : ''}`}
                onClick={() => onChoice(i)}
              >
                <strong>Question {i + 1}</strong>
                <span className="exam-period" style={{ color: unit?.color }}>{unit?.period}</span>
                <span className="exam-choice-text">{p.prompt}</span>
              </button>
            );
          })}
        </div>
      </div>

      {choice !== null && (
        <SaqCard
          number={choice + 1}
          prompt={getPrompt(exam, saqIds[choice])}
          response={responses[saqIds[choice]]}
          onResponse={onResponse}
        />
      )}

      <div className="exam-nav-buttons end">
        <button
          className="btn btn-primary"
          onClick={() => confirmFinish(blankParts, blankParts === 1 ? 'blank part' : 'blank parts') && onFinish()}
        >
          Finish Short Answer
        </button>
      </div>
    </div>
  );
}

export function DbqDocuments({ dbq }) {
  const unit = units.find(u => u.id === dbq.unit);
  return (
    <div className="dbq-documents">
      <div className="dbq-documents-header"><span>Documents</span></div>
      {dbq.documents.map((doc, i) => (
        <div key={i} className="dbq-doc">
          <div className="dbq-doc-number" style={{ backgroundColor: unit?.color }}>Doc {i + 1}</div>
          <div className="dbq-doc-source">Source: {doc.source}</div>
          <blockquote className="stimulus-text">{doc.text}</blockquote>
        </div>
      ))}
      <p className="dbq-note">Documents are excerpted and adapted for practice.</p>
    </div>
  );
}

export function DbqSection({ dbq, response, onChange, onFinish }) {
  const cited = countCitedDocuments(response, dbq.documents.length);

  return (
    <div className="exam-written">
      <div className="written-prompt-card">
        <div className="written-label">Question 1 · Document-Based Question</div>
        <p className="written-prompt-text">{dbq.prompt}</p>
      </div>
      <div className="dbq-layout">
        <DbqDocuments dbq={dbq} />
        <div className="dbq-writing">
          <textarea
            className="written-textarea dbq-textarea"
            placeholder="Thesis first. Then contextualization, body paragraphs that use the documents to support your argument (cite them as Doc 1, Doc 2...), sourcing for at least two documents, and outside evidence."
            value={response}
            onChange={(e) => onChange(e.target.value)}
          />
          <div className="written-meta">
            <span className="word-count">
              {words(response)} words · {cited}/{dbq.documents.length} docs cited
            </span>
            <button
              className="btn btn-primary"
              onClick={() => confirmFinish(response.trim() ? 0 : 1, 'empty essay') && onFinish()}
            >
              Finish DBQ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LeqSection({ exam, choice, response, onChoice, onChange, onFinish }) {
  const { leqIds } = exam;
  return (
    <div className="exam-written">
      <div className="exam-choice">
        <h3>Choose ONE question</h3>
        <div className="exam-choice-options three">
          {leqIds.map((id, i) => {
            const p = getPrompt(exam, id);
            const unit = units.find(u => u.id === p.unit);
            return (
              <button
                key={id}
                className={`exam-choice-option ${choice === id ? 'selected' : ''}`}
                onClick={() => onChoice(id)}
              >
                <strong>Question {i + 2}</strong>
                <span className="exam-period" style={{ color: unit?.color }}>{unit?.period}</span>
                <span className="exam-choice-text">{p.prompt}</span>
              </button>
            );
          })}
        </div>
      </div>

      {choice !== null && (
        <>
          <textarea
            className="written-textarea exam-leq-textarea"
            placeholder="Thesis with a line of reasoning, context, two or more body paragraphs with specific evidence, and historical reasoning (causation, comparison, or continuity and change)."
            value={response}
            onChange={(e) => onChange(e.target.value)}
          />
          <div className="written-meta">
            <span className="word-count">{words(response)} words</span>
          </div>
        </>
      )}

      <div className="exam-nav-buttons end">
        <button
          className="btn btn-primary"
          onClick={() => confirmFinish(choice === null || !response.trim() ? 1 : 0, 'empty essay') && onFinish()}
        >
          Finish Exam
        </button>
      </div>
    </div>
  );
}
