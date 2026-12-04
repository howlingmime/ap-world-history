import { useState, useEffect } from 'react';
import { getDbq, DBQ_RUBRIC, DBQ_MAX, countCitedDocuments } from '../data/dbqs';
import { units } from '../data/units';
import confetti from 'canvas-confetti';

const draftKey = (dbqId) => `ap-world-dbq-draft-${dbqId}`;

function loadDraft(dbqId) {
  try {
    return localStorage.getItem(draftKey(dbqId)) || '';
  } catch {
    return '';
  }
}

function Dbq({ dbqId, bestScore, onComplete, onBack }) {
  const dbq = getDbq(dbqId);
  const unit = units.find(u => u.id === dbq?.unit);

  const [response, setResponse] = useState(() => loadDraft(dbqId));
  const [phase, setPhase] = useState('write'); // write | score | done
  const [scores, setScores] = useState({});
  const [showHipp, setShowHipp] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(draftKey(dbqId), response);
    } catch {
      // Draft saving is a convenience; ignore storage failures
    }
  }, [dbqId, response]);

  if (!dbq) {
    return <div className="loading">DBQ not found.</div>;
  }

  const wordCount = response.trim() ? response.trim().split(/\s+/).length : 0;
  const docsCited = countCitedDocuments(response, dbq.documents.length);
  const allScored = DBQ_RUBRIC.every(r => scores[r.id] !== undefined);
  const total = DBQ_RUBRIC.reduce((sum, r) => sum + (scores[r.id] || 0), 0);

  const handleFinish = () => {
    setPhase('done');
    onComplete(dbqId, total);
    if (total >= 5) {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    }
  };

  const handleRevise = () => {
    setScores({});
    setPhase('write');
  };

  return (
    <div className="dbq-container">
      <div className="written-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="unit-badge" style={{ backgroundColor: unit?.color }}>
          📜 DBQ · Unit {dbq.unit}
        </div>
        <div className="written-progress">
          {bestScore !== undefined ? `Best: ${bestScore}/${DBQ_MAX}` : 'Suggested time: 60 min'}
        </div>
      </div>

      <div className="written-prompt-card">
        <div className="written-label">Document-Based Question · {dbq.title}</div>
        <p className="written-prompt-text">{dbq.prompt}</p>
        <p className="dbq-directions">
          Suggested reading period: 15 minutes. Suggested writing time: 45 minutes. Make a thesis, give
          context, use at least four documents to support your argument, add evidence beyond the documents,
          and explain the sourcing (HIPP) of at least two documents. Cite documents as "Doc 1", "Doc 2", etc.
        </p>
      </div>

      <div className="dbq-layout">
        <div className="dbq-documents">
          <div className="dbq-documents-header">
            <span>Documents</span>
            {phase !== 'write' && (
              <button className="dbq-hipp-toggle" onClick={() => setShowHipp(!showHipp)}>
                {showHipp ? 'Hide' : 'Show'} sourcing ideas
              </button>
            )}
          </div>
          {dbq.documents.map((doc, i) => (
            <div key={i} className="dbq-doc">
              <div className="dbq-doc-number" style={{ backgroundColor: unit?.color }}>Doc {i + 1}</div>
              <div className="dbq-doc-source">Source: {doc.source}</div>
              <blockquote className="stimulus-text">{doc.text}</blockquote>
              {showHipp && phase !== 'write' && (
                <div className="dbq-hipp">💡 {doc.sourcing}</div>
              )}
            </div>
          ))}
          <p className="dbq-note">Documents are excerpted and adapted for practice.</p>
        </div>

        <div className="dbq-writing">
          {phase === 'write' && (
            <>
              <textarea
                className="written-textarea dbq-textarea"
                placeholder="Thesis first. Then contextualization, body paragraphs that use the documents to support your argument (cite them as Doc 1, Doc 2...), sourcing for at least two documents, and outside evidence."
                value={response}
                onChange={(e) => setResponse(e.target.value)}
              />
              <div className="written-meta">
                <span className="word-count">
                  {wordCount} words · {docsCited}/{dbq.documents.length} docs cited · draft saved
                </span>
                <div className="written-actions">
                  <button
                    className="btn btn-primary"
                    onClick={() => setPhase('score')}
                    disabled={response.trim().length === 0}
                  >
                    Score My Essay
                  </button>
                </div>
              </div>
            </>
          )}

          {phase !== 'write' && (
            <div className="written-result">
              {phase === 'score' ? (
                <p className="written-feedback">
                  Score your essay the way an AP reader would. Reread it against each rubric row and pick the
                  level you honestly earned.
                </p>
              ) : (
                <div className="written-score-row">
                  <div className="written-score-block">
                    <div className="written-score">
                      {total}<span className="score-divider">/</span>{DBQ_MAX}
                    </div>
                    <div className="written-percentage">+{total * 15} XP</div>
                  </div>
                  <p className="written-feedback">
                    {total >= 6
                      ? 'Excellent: that would be a top-scoring DBQ.'
                      : total >= 4
                        ? 'Solid. Sourcing and complexity are usually the points that separate a 4 from a 6.'
                        : 'Keep building. Focus first on a clear thesis and using four documents to support it.'}
                  </p>
                </div>
              )}

              <div className="dbq-auto-check">
                <span>📊 Auto-check:</span> {wordCount} words, {docsCited} document{docsCited === 1 ? '' : 's'} cited by number
                {docsCited < 4 && ' (the 2-point evidence row needs at least 4 documents used to support your argument)'}
                {wordCount < 300 && '. Top-scoring DBQs usually run 500+ words, so this may be too short to earn sourcing or complexity'}
              </div>

              {DBQ_RUBRIC.map(row => (
                <div key={row.id} className="rubric-section dbq-rubric-row">
                  <h4>{row.label} <span className="dbq-rubric-max">0–{row.max} pt{row.max > 1 ? 's' : ''}</span></h4>
                  <div className="dbq-levels">
                    {row.levels.map((desc, points) => (
                      <button
                        key={points}
                        className={`dbq-level ${scores[row.id] === points ? 'selected' : ''}`}
                        onClick={() => phase === 'score' && setScores({ ...scores, [row.id]: points })}
                        disabled={phase !== 'score'}
                      >
                        <span className="dbq-level-points">{points}</span>
                        <span>{desc}</span>
                      </button>
                    ))}
                  </div>
                  {row.id === 'context' && <p className="dbq-hint">{dbq.contextHint}</p>}
                  {row.id === 'outside' && (
                    <p className="dbq-hint">Outside evidence that works here: {dbq.outsideEvidence.join('; ')}.</p>
                  )}
                </div>
              ))}

              <div className="written-result-actions">
                <button className="btn btn-secondary" onClick={handleRevise}>
                  {phase === 'score' ? '← Keep Writing' : 'Revise Essay'}
                </button>
                {phase === 'score' ? (
                  <button className="btn btn-primary" onClick={handleFinish} disabled={!allScored}>
                    {allScored ? `Finish: ${total}/${DBQ_MAX}` : 'Score every row to finish'}
                  </button>
                ) : (
                  <button className="btn btn-primary" onClick={onBack}>Back to Dashboard</button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dbq;
