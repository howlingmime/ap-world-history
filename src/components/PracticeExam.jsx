import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  SECTIONS, MCQ_TOTAL, buildExam, practiceTests, RANDOM_TEST_ID, computeResults, answeredSaqIds, SAQ_PARTS, LEQ_RUBRIC,
  loadSavedExam, saveExam, clearSavedExam
} from '../data/practiceExam';
import { DBQ_RUBRIC } from '../data/dbqs';
import { McqSection, SaqSection, DbqSection, LeqSection } from './ExamSections';
import { ScoringPhase, ResultsPhase } from './ExamReview';

const PHASES = ['mcq', 'saq', 'dbq', 'leq', 'score', 'results'];
const isSection = (phase) => SECTIONS.some(s => s.id === phase);

function newExamState(testId, timed) {
  return {
    exam: buildExam(testId),
    timed,
    phase: 'mcq',
    started: false, // has the current section begun (and its clock started)?
    timeLeft: Object.fromEntries(SECTIONS.map(s => [s.id, s.minutes * 60])),
    mcqAnswers: {},
    flagged: {},
    mcqIndex: 0,
    saqChoice: null,
    saqResponses: {},
    dbqResponse: '',
    leqChoice: null,
    leqResponse: '',
    scores: { saq: {}, dbq: {}, leq: {} }
  };
}

// Blank responses can only earn 0, so score them automatically
function zeroBlankResponses(s) {
  const saq = { ...s.scores.saq };
  answeredSaqIds(s.exam, s.saqChoice).forEach(id =>
    SAQ_PARTS.forEach(p => {
      if (!(s.saqResponses[id]?.[p] || '').trim()) saq[`${id}-${p}`] = 0;
    })
  );
  const zeroRows = (rows) => Object.fromEntries(rows.map(r => [r.id, 0]));
  return {
    saq,
    dbq: s.dbqResponse.trim() ? s.scores.dbq : zeroRows(DBQ_RUBRIC),
    leq: s.leqChoice !== null && s.leqResponse.trim() ? s.scores.leq : zeroRows(LEQ_RUBRIC)
  };
}

// Move to the next phase. A question left unchosen counts as unanswered.
function advance(s) {
  const next = PHASES[PHASES.indexOf(s.phase) + 1];
  const moved = {
    ...s,
    phase: next,
    started: false,
    saqChoice: s.phase === 'saq' && s.saqChoice === null ? 2 : s.saqChoice
  };
  return next === 'score' ? { ...moved, scores: zeroBlankResponses(moved) } : moved;
}

function formatTime(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const mm = h ? String(m).padStart(2, '0') : m;
  return `${h ? `${h}:` : ''}${mm}:${String(s).padStart(2, '0')}`;
}

const mcqScore = (state) =>
  state.exam.mcq.filter((q, i) => state.mcqAnswers[i] === q.correct).length;

function TestPicker({ selected, onSelect, examHistory }) {
  const options = [
    ...practiceTests.map(t => ({ id: t.id, title: t.title, desc: t.description })),
    {
      id: RANDOM_TEST_ID,
      title: '🎲 Random Mix',
      desc: 'A new exam assembled at random from the question banks each time.'
    }
  ];
  return (
    <div className="exam-test-picker">
      {options.map(o => {
        const taken = examHistory.filter(e => (e.testId || RANDOM_TEST_ID) === o.id);
        const best = taken.reduce((b, e) => (!b || e.composite > b.composite ? e : b), null);
        return (
          <button
            key={o.id}
            className={`exam-test-option ${selected === o.id ? 'selected' : ''}`}
            onClick={() => onSelect(o.id)}
          >
            <strong>{o.title}</strong>
            <span className="exam-test-desc">{o.desc}</span>
            <span className="exam-test-status">
              {best ? `Best: ${best.apScore} (${best.composite}/100) · taken ${taken.length}×` : 'Not taken yet'}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ExamIntro({ saved, examHistory, onStart, onResume, onDiscard, onBack }) {
  const [timed, setTimed] = useState(true);
  const [testId, setTestId] = useState(() => {
    // Suggest the first numbered test not yet taken
    const next = practiceTests.find(t => !examHistory.some(e => e.testId === t.id));
    return next ? next.id : RANDOM_TEST_ID;
  });
  const totalMinutes = SECTIONS.reduce((sum, s) => sum + s.minutes, 0);
  const savedSection = saved && SECTIONS.find(s => s.id === saved.phase);

  return (
    <div className="exam-container">
      <div className="written-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
      </div>
      <div className="exam-intro">
        <h1>🏛️ Full Practice Exam</h1>
        <p className="tagline">
          A complete AP World History: Modern exam in the official format: {MCQ_TOTAL} multiple-choice questions,
          3 short answers, a DBQ, and a long essay. About {Math.floor(totalMinutes / 60)} hours {totalMinutes % 60} minutes.
        </p>

        <table className="exam-table exam-overview">
          <thead>
            <tr><th>Section</th><th>Time</th><th>Weight</th></tr>
          </thead>
          <tbody>
            {SECTIONS.map(s => (
              <tr key={s.id}><td>{s.label}</td><td>{s.minutes} min</td><td>{s.weight}%</td></tr>
            ))}
          </tbody>
        </table>

        {saved ? (
          <div className="exam-resume">
            <p>
              You have <strong>{saved.exam.title}</strong> in progress
              {savedSection ? ` (${savedSection.label})` : ' (scoring your responses)'}.
            </p>
            <div className="quiz-complete-actions">
              <button className="btn btn-primary" onClick={onResume}>Resume Exam →</button>
              <button
                className="btn btn-secondary"
                onClick={() => window.confirm('Discard your exam in progress and start over?') && onDiscard()}
              >
                Discard and Start Over
              </button>
            </div>
          </div>
        ) : (
          <>
            <h3 className="exam-intro-subhead">Choose a test</h3>
            <TestPicker selected={testId} onSelect={setTestId} examHistory={examHistory} />
            <h3 className="exam-intro-subhead">Timing</h3>
            <div className="exam-timing">
              <label className={`exam-timing-option ${timed ? 'selected' : ''}`}>
                <input type="radio" checked={timed} onChange={() => setTimed(true)} />
                <span><strong>Timed</strong> Each section has a countdown and ends when time runs out, like exam day.</span>
              </label>
              <label className={`exam-timing-option ${!timed ? 'selected' : ''}`}>
                <input type="radio" checked={!timed} onChange={() => setTimed(false)} />
                <span><strong>Untimed</strong> Take as long as you need. Good for a first run.</span>
              </label>
            </div>
            <p className="exam-fineprint">
              Your work saves automatically, so you can leave and come back. Each section has its own clock that
              only runs while you're in it. Answers and scoring come at the end.
            </p>
            <button className="btn btn-primary exam-start" onClick={() => onStart(testId, timed)}>Start Exam →</button>
          </>
        )}
      </div>
    </div>
  );
}

function PracticeExam({ examHistory = [], onComplete, onBack }) {
  const [state, setState] = useState(null);
  const [saved, setSaved] = useState(() => loadSavedExam());
  const [paused, setPaused] = useState(false);
  const [result, setResult] = useState(null);

  const phase = state?.phase;
  const ticking = !!state && state.timed && state.started && !paused && isSection(phase);

  // Persist every change until the exam is scored
  useEffect(() => {
    if (state && state.phase !== 'results') saveExam(state);
  }, [state]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [phase, state?.started, state?.mcqIndex]);

  useEffect(() => {
    if (!ticking) return;
    const timer = setInterval(() => {
      setState(s => {
        const left = s.timeLeft[s.phase] - 1;
        const next = { ...s, timeLeft: { ...s.timeLeft, [s.phase]: Math.max(left, 0) } };
        return left > 0 ? next : advance(next);
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [ticking]);

  const update = (patch) => setState(s => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));

  if (!state) {
    return (
      <ExamIntro
        saved={saved}
        examHistory={examHistory}
        onBack={onBack}
        onStart={(testId, timed) => setState(newExamState(testId, timed))}
        onResume={() => {
          setState(saved);
          setPaused(saved.started && isSection(saved.phase) && saved.timed);
        }}
        onDiscard={() => {
          clearSavedExam();
          setSaved(null);
        }}
      />
    );
  }

  const section = SECTIONS.find(s => s.id === phase);
  const finishSection = () => update(advance);

  const handleSeeScore = () => {
    const saqPoints = answeredSaqIds(state.exam, state.saqChoice).reduce(
      (sum, id) => sum + SAQ_PARTS.reduce((n, p) => n + (state.scores.saq[`${id}-${p}`] || 0), 0),
      0
    );
    const sumRows = (rows) => Object.values(rows).reduce((a, b) => a + b, 0);
    const computed = computeResults({
      mcqCorrect: mcqScore(state),
      saqPoints,
      dbqPoints: sumRows(state.scores.dbq),
      leqPoints: sumRows(state.scores.leq)
    });

    const mcqByUnit = {};
    state.exam.mcq.forEach((q, i) => {
      mcqByUnit[q.unit] = mcqByUnit[q.unit] || { correct: 0, total: 0 };
      mcqByUnit[q.unit].total += 1;
      if (state.mcqAnswers[i] === q.correct) mcqByUnit[q.unit].correct += 1;
    });

    setResult(computed);
    clearSavedExam();
    update({ phase: 'results' });
    onComplete({
      ...computed,
      mcqByUnit,
      testId: state.exam.testId,
      dbqId: state.exam.dbqId,
      dbqPoints: sumRows(state.scores.dbq)
    });
    if (computed.apScore >= 4) {
      confetti({ particleCount: 150, spread: 90, origin: { y: 0.5 } });
    }
  };

  const timeLeft = section ? state.timeLeft[section.id] : 0;

  return (
    <div className="exam-container">
      <div className="written-header exam-header">
        <button className="back-btn" onClick={onBack}>
          {phase === 'results' ? '← Dashboard' : '← Save & Exit'}
        </button>
        <div className="unit-badge exam-badge">
          🏛️ {state.exam.title}{section ? ` · ${section.short}` : phase === 'score' ? ' · Scoring' : ' · Results'}
        </div>
        {section && state.timed && state.started && (
          <div className="exam-clock">
            <span className={`exam-time ${timeLeft <= 300 ? 'low' : ''}`}>⏱ {formatTime(timeLeft)}</span>
            <button className="dbq-hipp-toggle" onClick={() => setPaused(!paused)}>
              {paused ? 'Resume' : 'Pause'}
            </button>
          </div>
        )}
      </div>

      {section && (
        <div className="exam-steps">
          {SECTIONS.map(s => (
            <span
              key={s.id}
              className={`exam-step ${s.id === phase ? 'current' : PHASES.indexOf(s.id) < PHASES.indexOf(phase) ? 'done' : ''}`}
            >
              {s.short}
            </span>
          ))}
        </div>
      )}

      {section && !state.started && (
        <div className="exam-section-intro">
          <div className="written-label">{section.label}</div>
          <h2>{section.minutes} minutes · {section.weight}% of your score</h2>
          <p>{section.directions}</p>
          <p className="exam-fineprint">
            {state.timed
              ? 'The clock starts when you begin and the section ends automatically when time runs out.'
              : 'Untimed: suggested time is shown above, but no clock will run.'}
          </p>
          <button className="btn btn-primary" onClick={() => update({ started: true })}>
            Begin {section.short} →
          </button>
        </div>
      )}

      {section && state.started && paused && (
        <div className="exam-section-intro">
          <h2>⏸ Paused</h2>
          <p>The clock is stopped and the questions are hidden. On exam day there are no pauses, so use this sparingly.</p>
          <button className="btn btn-primary" onClick={() => setPaused(false)}>Resume →</button>
        </div>
      )}

      {section && state.started && !paused && (
        <>
          {phase === 'mcq' && (
            <McqSection
              items={state.exam.mcq}
              answers={state.mcqAnswers}
              flagged={state.flagged}
              index={state.mcqIndex}
              onAnswer={(i, opt) => update(s => ({ mcqAnswers: { ...s.mcqAnswers, [i]: opt } }))}
              onFlag={(i) => update(s => ({ flagged: { ...s.flagged, [i]: !s.flagged[i] } }))}
              onGo={(i) => update({ mcqIndex: i })}
              onFinish={finishSection}
            />
          )}
          {phase === 'saq' && (
            <SaqSection
              exam={state.exam}
              choice={state.saqChoice}
              responses={state.saqResponses}
              onChoice={(i) => update({ saqChoice: i })}
              onResponse={(id, part, text) => update(s => ({
                saqResponses: { ...s.saqResponses, [id]: { ...s.saqResponses[id], [part]: text } }
              }))}
              onFinish={finishSection}
            />
          )}
          {phase === 'dbq' && (
            <DbqSection
              dbq={state.exam.dbq}
              response={state.dbqResponse}
              onChange={(text) => update({ dbqResponse: text })}
              onFinish={finishSection}
            />
          )}
          {phase === 'leq' && (
            <LeqSection
              exam={state.exam}
              choice={state.leqChoice}
              response={state.leqResponse}
              onChoice={(id) => update({ leqChoice: id })}
              onChange={(text) => update({ leqResponse: text })}
              onFinish={finishSection}
            />
          )}
        </>
      )}

      {phase === 'score' && (
        <ScoringPhase
          state={state}
          mcqCorrect={mcqScore(state)}
          onScore={(group, key, pts) => update(s => ({
            scores: { ...s.scores, [group]: { ...s.scores[group], [key]: pts } }
          }))}
          onFinish={handleSeeScore}
        />
      )}

      {phase === 'results' && result && (
        <ResultsPhase
          state={state}
          result={result}
          onBack={onBack}
          onNewExam={() => {
            setResult(null);
            setSaved(null);
            setState(null);
          }}
        />
      )}
    </div>
  );
}

export default PracticeExam;
