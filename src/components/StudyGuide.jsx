import { units } from '../data/units';

function StudyGuide({ unitId, onBack, onStartQuiz, onStartFlashcards }) {
  const unit = units.find(u => u.id === unitId);

  if (!unit) {
    return <div className="loading">Loading study guide...</div>;
  }

  return (
    <div className="study-guide-container">
      <div className="study-guide-header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <div className="unit-badge large" style={{ backgroundColor: unit.color }}>
          {unit.emoji} Unit {unitId}: {unit.title}
        </div>
      </div>

      <div className="study-guide-content">
        <div className="guide-section overview">
          <h2>📚 Overview</h2>
          <p>{unit.description}</p>
          <div className="exam-weight">
            <span className="weight-label">Time Period:</span>
            <span className="weight-value" style={{ color: unit.color }}>{unit.period}</span>
          </div>
          <div className="exam-weight">
            <span className="weight-label">AP Exam Weight:</span>
            <span className="weight-value" style={{ color: unit.color }}>{unit.weight}</span>
          </div>
        </div>

        <div className="guide-section key-topics">
          <h2>🎯 Key Topics</h2>
          <ul>
            {unit.keyTopics.map((topic, index) => (
              <li key={index}>
                <span className="topic-bullet" style={{ backgroundColor: unit.color }}>•</span>
                {topic}
              </li>
            ))}
          </ul>
        </div>

        <div className="guide-section vocabulary">
          <h2>📖 Essential Vocabulary</h2>
          <div className="vocab-grid">
            {unit.concepts.map((concept, index) => (
              <div key={index} className="vocab-item">
                <div className="vocab-term" style={{ borderLeftColor: unit.color }}>
                  {concept.term}
                </div>
                <div className="vocab-definition">
                  {concept.definition}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="guide-section study-tips">
          <h2>💡 Study Tips for Unit {unitId}</h2>
          <div className="tips-grid">
            {unit.studyTips.map((tip, index) => (
              <div key={index} className="tip">{tip}</div>
            ))}
          </div>
        </div>

        <div className="study-actions">
          <button
            className="btn btn-primary action-btn"
            style={{ backgroundColor: unit.color }}
            onClick={() => onStartQuiz(unitId)}
          >
            📝 Take Quiz
          </button>
          <button
            className="btn btn-secondary action-btn"
            onClick={() => onStartFlashcards(unitId)}
          >
            🃏 Study Flashcards
          </button>
        </div>
      </div>
    </div>
  );
}

export default StudyGuide;
