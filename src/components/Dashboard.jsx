import { units } from '../data/units';
import { CHECK_IN_LENGTH, isToday } from '../data/checkIn';
import { dbqs, DBQ_MAX } from '../data/dbqs';
import { loadSavedExam } from '../data/practiceExam';

function Dashboard({ progress, levelInfo, onSelectUnit, onStartCheckIn, onStartDbq, onStartExam, getUnitAccuracy, getWeakestUnits }) {
  const examHistory = progress.examHistory || [];
  const lastExam = examHistory[examHistory.length - 1];
  const bestExam = examHistory.reduce((best, e) => (!best || e.composite > best.composite ? e : best), null);
  const examInProgress = !!loadSavedExam();
  const weakestUnits = getWeakestUnits();
  const { checkIns } = progress;
  const checkedInToday = isToday(checkIns.lastDate);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>🌍 AP World History: Modern</h1>
        <p className="tagline">c. 1200 to the present — master the exam, one era at a time!</p>
      </div>

      <div className="stats-row">
        <div className="stat-card level-card">
          <div className="level-badge">
            <span className="level-number">{levelInfo.level}</span>
            <span className="level-label">LEVEL</span>
          </div>
          <div className="xp-bar">
            <div
              className="xp-fill"
              style={{ width: `${(levelInfo.currentXp / levelInfo.xpForNextLevel) * 100}%` }}
            />
          </div>
          <div className="xp-text">
            {levelInfo.currentXp} / {levelInfo.xpForNextLevel} XP
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🔥</div>
          <div className="stat-value">{progress.streakDays}</div>
          <div className="stat-label">Day Streak</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-value">{progress.totalQuizzesTaken}</div>
          <div className="stat-label">Quizzes</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-value">
            {progress.totalQuestionsAnswered > 0
              ? Math.round((progress.correctAnswers / progress.totalQuestionsAnswered) * 100)
              : 0}%
          </div>
          <div className="stat-label">Accuracy</div>
        </div>
      </div>

      <div className={`check-in-card ${checkedInToday ? 'done' : ''}`}>
        <div className="check-in-info">
          <h3>📅 Daily Check-in</h3>
          {checkedInToday ? (
            <p>
              Done for today: <strong>{checkIns.lastCorrect}/{checkIns.lastTotal}</strong> correct.
              Come back tomorrow to keep your check-in streak going.
            </p>
          ) : (
            <p>
              {CHECK_IN_LENGTH} quick questions mixed from the units you've studied, weighted toward your weakest areas.
            </p>
          )}
        </div>
        <div className="check-in-side">
          <div className="check-in-streak">
            <span className="check-in-streak-value">{checkIns.streak}</span>
            <span className="check-in-streak-label">check-in streak</span>
          </div>
          {!checkedInToday && (
            <button className="btn btn-primary" onClick={onStartCheckIn}>
              Start Check-in →
            </button>
          )}
        </div>
      </div>

      <div className="exam-card" onClick={onStartExam}>
        <div className="exam-card-info">
          <h3>🏛️ Full Practice Exam</h3>
          <p>
            Six full-length practice tests plus a random mix, in the real format: 55 multiple choice, 3 short
            answers, a DBQ, and a long essay, with section timers and an estimated AP score (1–5) at the end.
          </p>
          {lastExam && (
            <p className="exam-card-history">
              Last: <strong>{lastExam.apScore}</strong> ({lastExam.composite}/100)
              {bestExam && examHistory.length > 1 && <> · Best: <strong>{bestExam.apScore}</strong> ({bestExam.composite}/100)</>}
              {' · '}{examHistory.length} taken
            </p>
          )}
        </div>
        <button className="btn btn-primary">
          {examInProgress ? 'Resume Exam →' : 'Start Exam →'}
        </button>
      </div>

      {weakestUnits.length > 0 && (
        <div className="focus-section">
          <h3>📌 Suggested Focus Areas</h3>
          <div className="focus-units">
            {weakestUnits.map(({ unitId, accuracy }) => {
              const unit = units.find(u => u.id === unitId);
              return (
                <div
                  key={unitId}
                  className="focus-unit"
                  onClick={() => onSelectUnit(unitId)}
                  style={{ borderColor: unit?.color }}
                >
                  <span className="focus-emoji">{unit?.emoji}</span>
                  <span className="focus-name">Unit {unitId}</span>
                  <span className="focus-accuracy" style={{ color: accuracy < 60 ? '#EF4444' : '#F59E0B' }}>
                    {Math.round(accuracy)}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="units-section">
        <h2>📚 Study Units</h2>
        <div className="units-grid">
          {units.map(unit => {
            const accuracy = getUnitAccuracy(unit.id);
            const unitProgress = progress.unitProgress[unit.id];

            return (
              <div
                key={unit.id}
                className="unit-card"
                onClick={() => onSelectUnit(unit.id)}
                style={{ '--unit-color': unit.color }}
              >
                <div className="unit-card-header" style={{ backgroundColor: unit.color }}>
                  <span className="unit-emoji">{unit.emoji}</span>
                  <span className="unit-number">Unit {unit.id}</span>
                  <span className="unit-weight">{unit.weight}</span>
                </div>
                <div className="unit-card-body">
                  <h3 className="unit-title">{unit.title}</h3>
                  <p className="unit-period" style={{ color: unit.color }}>{unit.period}</p>
                  <p className="unit-desc">{unit.description}</p>
                  <div className="unit-stats">
                    {unitProgress.quizzesTaken > 0 ? (
                      <>
                        <div className="unit-stat">
                          <span className="unit-stat-value">{unitProgress.quizzesTaken}</span>
                          <span className="unit-stat-label">quizzes</span>
                        </div>
                        <div className="unit-stat">
                          <span className="unit-stat-value" style={{ color: accuracy >= 70 ? '#10B981' : accuracy >= 50 ? '#F59E0B' : '#EF4444' }}>
                            {accuracy}%
                          </span>
                          <span className="unit-stat-label">accuracy</span>
                        </div>
                      </>
                    ) : (
                      <div className="unit-stat not-started">Not started yet</div>
                    )}
                  </div>
                </div>
                <div className="unit-card-footer">
                  <span className="study-prompt">Click to study →</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="dbq-section">
        <h2>📜 Document-Based Questions</h2>
        <p className="dbq-section-desc">
          The DBQ is 25% of your exam score. Write a full essay from 7 documents, then score it on the official 7-point rubric.
        </p>
        <div className="dbq-cards">
          {dbqs.map(dbq => {
            const unit = units.find(u => u.id === dbq.unit);
            const best = progress.dbqScores[dbq.id];
            return (
              <div
                key={dbq.id}
                className="dbq-card"
                onClick={() => onStartDbq(dbq.id)}
                style={{ borderTopColor: unit?.color }}
              >
                <div className="dbq-card-unit" style={{ color: unit?.color }}>
                  {unit?.emoji} Unit {dbq.unit} · {unit?.period}
                </div>
                <h3>{dbq.title}</h3>
                <p>{dbq.prompt}</p>
                <div className="dbq-card-footer">
                  {best !== undefined ? `Best score: ${best}/${DBQ_MAX}` : 'Not attempted'}
                  <span className="study-prompt">Start →</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="achievements-preview">
        <h3>🏆 Recent Achievements</h3>
        <div className="achievement-icons">
          {progress.achievements.length > 0 ? (
            progress.achievements.slice(-5).map(id => {
              const achievementEmojis = {
                first_quiz: '🎯',
                perfect_quiz: '💯',
                streak_3: '🔥',
                streak_7: '⚡',
                all_units: '🌍',
                flashcard_master: '🃏',
                quiz_veteran: '🏆',
                century: '💪',
                historian: '📜',
                check_in_5: '📅',
                first_dbq: '🔎',
                full_exam: '🏛️',
                expert: '🎓'
              };
              return (
                <span key={id} className="achievement-icon">{achievementEmojis[id]}</span>
              );
            })
          ) : (
            <span className="no-achievements">Complete activities to earn achievements!</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
