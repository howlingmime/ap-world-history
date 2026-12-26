// After the exam: self-score the free responses, then see the estimated AP score.
import { useState } from 'react';
import { units } from '../data/units';
import { SKILLS } from '../data/stimulusSets';
import { DBQ_RUBRIC, DBQ_MAX, countCitedDocuments } from '../data/dbqs';
import { SaqStimulus } from './ExamSections';
import { gradeResponse } from '../data/writtenPrompts';
import {
  getPrompt, splitSaqParts, answeredSaqIds, SAQ_PARTS, SAQ_MAX, LEQ_RUBRIC, LEQ_MAX, MCQ_TOTAL
} from '../data/practiceExam';

function RubricRows({ rows, scores, onPick, hints = {}, blank = false }) {
  return rows.map(row => (
    <div key={row.id} className="rubric-section dbq-rubric-row">
      <h4>{row.label} <span className="dbq-rubric-max">0–{row.max} pt{row.max > 1 ? 's' : ''}</span></h4>
      <div className="dbq-levels">
        {row.levels.map((desc, points) => (
          <button
            key={points}
            className={`dbq-level ${scores[row.id] === points ? 'selected' : ''}`}
            onClick={() => onPick(row.id, points)}
            disabled={blank && points > 0}
          >
            <span className="dbq-level-points">{points}</span>
            <span>{desc}</span>
          </button>
        ))}
      </div>
      {hints[row.id] && <p className="dbq-hint">{hints[row.id]}</p>}
    </div>
  ));
}

function KeywordCheck({ prompt, text }) {
  const graded = gradeResponse(prompt, text);
  return (
    <details className="exam-keyword-check">
      <summary>📊 Auto-check: {graded.score}/{graded.total} key ideas found. Open for details and the reader's note.</summary>
      {graded.hits.length > 0 && (
        <ul className="rubric-list hits">
          {graded.hits.map((h, i) => <li key={i}><span className="rubric-mark">✓</span>{h}</li>)}
        </ul>
      )}
      {graded.misses.length > 0 && (
        <ul className="rubric-list misses">
          {graded.misses.map((m, i) => <li key={i}><span className="rubric-mark">✗</span>{m}</li>)}
        </ul>
      )}
      <p className="dbq-hint">{prompt.guidance}</p>
    </details>
  );
}

function YourResponse({ text }) {
  return text.trim()
    ? <blockquote className="exam-your-response">{text}</blockquote>
    : <p className="exam-empty-response">No response written (0 points).</p>;
}

function isFullyScored(state) {
  const { scores } = state;
  const saqDone = answeredSaqIds(state.exam, state.saqChoice).every(id =>
    SAQ_PARTS.every(p => scores.saq[`${id}-${p}`] !== undefined)
  );
  return saqDone
    && DBQ_RUBRIC.every(r => scores.dbq[r.id] !== undefined)
    && LEQ_RUBRIC.every(r => scores.leq[r.id] !== undefined);
}

export function ScoringPhase({ state, mcqCorrect, onScore, onFinish }) {
  const { exam, scores } = state;
  const { dbq } = exam;
  const leq = state.leqChoice !== null ? getPrompt(exam, state.leqChoice) : null;
  const ready = isFullyScored(state);
  const saqNumbers = [1, 2, state.saqChoice + 1];

  return (
    <div className="exam-written">
      <div className="written-prompt-card">
        <div className="written-label">Score your free responses</div>
        <p className="written-prompt-text">
          Multiple choice is scored automatically: <strong>{mcqCorrect}/{MCQ_TOTAL}</strong>.
          Now score your writing the way an AP reader would. Reread each response against the rubric and pick
          the level you honestly earned. The auto-check only looks for key terms, so use it as a hint, not a grade.
        </p>
      </div>

      <h2 className="exam-score-heading">Short Answer <span>{SAQ_MAX} pts</span></h2>
      {answeredSaqIds(exam, state.saqChoice).map((id, n) => {
        const prompt = getPrompt(exam, id);
        const parts = splitSaqParts(prompt.prompt);
        const response = state.saqResponses[id] || {};
        return (
          <div key={id} className="written-prompt-card exam-score-card">
            <div className="written-label">Question {saqNumbers[n]}</div>
            <SaqStimulus stimulus={prompt.stimulus} />
            {SAQ_PARTS.map(part => {
              const key = `${id}-${part}`;
              return (
                <div key={part} className="exam-saq-part">
                  <p className="written-prompt-text"><strong>({part})</strong> {parts[part]}</p>
                  <YourResponse text={response[part] || ''} />
                  <div className="exam-point-buttons">
                    {[0, 1].map(pts => (
                      <button
                        key={pts}
                        className={`dbq-level ${scores.saq[key] === pts ? 'selected' : ''}`}
                        onClick={() => onScore('saq', key, pts)}
                        disabled={pts > 0 && !(response[part] || '').trim()}
                      >
                        <span className="dbq-level-points">{pts}</span>
                        <span>{pts ? 'Answered the task accurately with specific evidence' : 'Missing, inaccurate, or too vague'}</span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
            <KeywordCheck prompt={prompt} text={SAQ_PARTS.map(p => response[p] || '').join(' ')} />
          </div>
        );
      })}

      <h2 className="exam-score-heading">Document-Based Question <span>{DBQ_MAX} pts</span></h2>
      <div className="written-prompt-card exam-score-card">
        <div className="written-label">{dbq.title}</div>
        <p className="written-prompt-text">{dbq.prompt}</p>
        <div className="dbq-auto-check">
          <span>📊 Auto-check:</span> {countCitedDocuments(state.dbqResponse, dbq.documents.length)} of {dbq.documents.length} documents cited by number
        </div>
        <details className="exam-keyword-check">
          <summary>Show your essay</summary>
          <YourResponse text={state.dbqResponse} />
        </details>
        <details className="exam-keyword-check">
          <summary>Show sourcing ideas for each document</summary>
          <ul className="exam-hipp-list">
            {dbq.documents.map((doc, i) => <li key={i}><strong>Doc {i + 1}:</strong> {doc.sourcing}</li>)}
          </ul>
        </details>
        <RubricRows
          rows={DBQ_RUBRIC}
          scores={scores.dbq}
          onPick={(row, pts) => onScore('dbq', row, pts)}
          blank={!state.dbqResponse.trim()}
          hints={{
            context: dbq.contextHint,
            outside: `Outside evidence that works here: ${dbq.outsideEvidence.join('; ')}.`
          }}
        />
      </div>

      <h2 className="exam-score-heading">Long Essay <span>{LEQ_MAX} pts</span></h2>
      <div className="written-prompt-card exam-score-card">
        {leq ? (
          <>
            <p className="written-prompt-text">{leq.prompt}</p>
            <details className="exam-keyword-check">
              <summary>Show your essay</summary>
              <YourResponse text={state.leqResponse} />
            </details>
            <KeywordCheck prompt={leq} text={state.leqResponse} />
          </>
        ) : (
          <p className="exam-empty-response">No question chosen (0 points).</p>
        )}
        <RubricRows
          rows={LEQ_RUBRIC}
          scores={scores.leq}
          onPick={(row, pts) => onScore('leq', row, pts)}
          blank={!leq || !state.leqResponse.trim()}
        />
      </div>

      <div className="exam-nav-buttons end">
        <button className="btn btn-primary" onClick={onFinish} disabled={!ready}>
          {ready ? 'See My AP Score →' : 'Score every row to see your result'}
        </button>
      </div>
    </div>
  );
}

const AP_MESSAGES = {
  5: 'Extremely well qualified. You are exam-ready.',
  4: 'Well qualified. A little more polish could push you to a 5.',
  3: 'Qualified, a passing score. Target your weakest units and essay skills next.',
  2: 'Possibly qualified. Keep working through the unit quizzes and practice essays.',
  1: 'Just getting started. Use the study guides and flashcards, then try again.'
};

export function ResultsPhase({ state, result, onNewExam, onBack }) {
  const [showAll, setShowAll] = useState(false);
  const items = state.exam.mcq;

  const byUnit = units.map(u => {
    const qs = items.map((q, i) => ({ q, i })).filter(({ q }) => q.unit === u.id);
    return { unit: u, total: qs.length, correct: qs.filter(({ q, i }) => state.mcqAnswers[i] === q.correct).length };
  });

  const bySkill = Object.entries(SKILLS).map(([id, label]) => {
    const qs = items.map((q, i) => ({ q, i })).filter(({ q }) => q.skill === id);
    return { id, label, total: qs.length, correct: qs.filter(({ q, i }) => state.mcqAnswers[i] === q.correct).length };
  }).filter(s => s.total > 0);

  const review = items
    .map((q, i) => ({ q, i, picked: state.mcqAnswers[i] }))
    .filter(({ q, picked }) => showAll || picked !== q.correct);

  return (
    <div className="exam-results">
      <div className="quiz-complete exam-results-hero">
        <div className="exam-ap-label">Estimated AP Score</div>
        <div className={`exam-ap-score score-${result.apScore}`}>{result.apScore}</div>
        <p className="result-message">{AP_MESSAGES[result.apScore]}</p>
        <div className="exam-composite">Composite: {result.composite} / 100</div>
        <p className="exam-fineprint">
          Estimate only. The College Board sets new cut scores every year, and your free-response points are self-scored.
        </p>
      </div>

      <div className="exam-results-grid">
        <div className="exam-panel">
          <h3>Sections</h3>
          <table className="exam-table">
            <thead>
              <tr><th>Section</th><th>Raw</th><th>Weight</th><th>Points</th></tr>
            </thead>
            <tbody>
              {result.sections.map(s => (
                <tr key={s.id}>
                  <td>{s.label}</td>
                  <td>{s.raw}/{s.max}</td>
                  <td>{s.weight}%</td>
                  <td>{s.weighted.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="exam-panel">
          <h3>Multiple choice by unit</h3>
          {byUnit.map(({ unit, correct, total }) => {
            const pct = total ? Math.round((correct / total) * 100) : 0;
            return (
              <div key={unit.id} className="exam-bar-row">
                <span className="exam-bar-label">{unit.emoji} Unit {unit.id}</span>
                <div className="exam-bar"><div className="exam-bar-fill" style={{ width: `${pct}%`, backgroundColor: unit.color }} /></div>
                <span className="exam-bar-value">{correct}/{total}</span>
              </div>
            );
          })}
        </div>

        {bySkill.length > 0 && (
          <div className="exam-panel">
            <h3>Source questions by skill</h3>
            {bySkill.map(s => {
              const pct = Math.round((s.correct / s.total) * 100);
              return (
                <div key={s.id} className="exam-bar-row">
                  <span className="exam-bar-label">{s.label}</span>
                  <div className="exam-bar"><div className="exam-bar-fill" style={{ width: `${pct}%` }} /></div>
                  <span className="exam-bar-value">{s.correct}/{s.total}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="exam-panel exam-review">
        <div className="exam-review-header">
          <h3>Review multiple choice</h3>
          <button className="dbq-hipp-toggle" onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Show missed only' : 'Show all questions'}
          </button>
        </div>
        {review.length === 0 && <p className="rubric-empty">You didn't miss any. Perfect section!</p>}
        {review.map(({ q, i, picked }) => {
          const correct = picked === q.correct;
          return (
            <div key={q.key} className={`exam-review-item ${correct ? 'right' : 'wrong'}`}>
              <div className="question-number">
                Question {i + 1} · Unit {q.unit}
                {q.skill && <span className="skill-tag">{SKILLS[q.skill]}</span>}
              </div>
              {q.stimulus && <div className="exam-review-source">Source: {q.stimulus.title}</div>}
              <p className="exam-review-question">{q.question}</p>
              <p className="exam-review-answer">
                {picked === undefined
                  ? <span className="wrong-text">You left this blank.</span>
                  : <span className={correct ? 'right-text' : 'wrong-text'}>Your answer: {String.fromCharCode(65 + picked)}. {q.options[picked]}</span>}
                {!correct && <span className="right-text">Correct: {String.fromCharCode(65 + q.correct)}. {q.options[q.correct]}</span>}
              </p>
              <p className="exam-review-explanation">{q.explanation}</p>
            </div>
          );
        })}
      </div>

      <div className="quiz-complete-actions">
        <button className="btn btn-primary" onClick={onNewExam}>Take a New Exam</button>
        <button className="btn btn-secondary" onClick={onBack}>Back to Dashboard</button>
      </div>
    </div>
  );
}
