import { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import UnitMenu from './components/UnitMenu';
import Quiz from './components/Quiz';
import Flashcards from './components/Flashcards';
import StudyGuide from './components/StudyGuide';
import WrittenPrompt from './components/WrittenPrompt';
import Dbq from './components/Dbq';
import PracticeExam from './components/PracticeExam';
import AchievementPopup from './components/AchievementPopup';
import { useProgress } from './hooks/useProgress';
import { pickCheckInQuestions } from './data/checkIn';
import './App.css';

function App() {
  const [view, setView] = useState('dashboard');
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [checkInQuestions, setCheckInQuestions] = useState(null);
  const [selectedDbq, setSelectedDbq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const {
    progress,
    levelInfo,
    newAchievement,
    recordQuizResult,
    recordFlashcardStudy,
    recordCheckIn,
    recordDbq,
    recordExam,
    getOverallAccuracy,
    getUnitAccuracy,
    getWeakestUnits
  } = useProgress();

  const handleSelectUnit = (unitId) => {
    setSelectedUnit(unitId);
    setView('unitMenu');
  };

  const handleStartQuiz = (unitId) => {
    setSelectedUnit(unitId);
    setView('quiz');
  };

  const handleStartFlashcards = (unitId) => {
    setSelectedUnit(unitId);
    setView('flashcards');
  };

  const handleStartGuide = (unitId) => {
    setSelectedUnit(unitId);
    setView('guide');
  };

  const handleStartWritten = (unitId) => {
    setSelectedUnit(unitId);
    setView('written');
  };

  const handleStartSources = (unitId) => {
    setSelectedUnit(unitId);
    setView('sources');
  };

  const handleStartDbq = (dbqId) => {
    setSelectedDbq(dbqId);
    setView('dbq');
  };

  const handleStartExam = () => {
    setView('exam');
  };

  const handleStartCheckIn = () => {
    setCheckInQuestions(pickCheckInQuestions(progress.unitProgress));
    setView('checkin');
  };

  const handleCheckInComplete = (_unitId, _correct, _total, results) => {
    recordCheckIn(results);
  };

  const handleQuizComplete = (unitId, correct, total) => {
    recordQuizResult(unitId, correct, total);
  };

  const handleFlashcardStudy = (unitId, count) => {
    recordFlashcardStudy(unitId, count);
  };

  const handleBack = () => {
    if (view === 'quiz' || view === 'sources' || view === 'flashcards' || view === 'guide' || view === 'written') {
      setView('unitMenu');
    } else {
      setView('dashboard');
      setSelectedUnit(null);
    }
  };

  return (
    <div className="app">
      <AchievementPopup achievement={newAchievement} />

      {view === 'dashboard' && (
        <Dashboard
          progress={progress}
          levelInfo={levelInfo}
          onSelectUnit={handleSelectUnit}
          onStartCheckIn={handleStartCheckIn}
          onStartDbq={handleStartDbq}
          onStartExam={handleStartExam}
          getOverallAccuracy={getOverallAccuracy}
          getUnitAccuracy={getUnitAccuracy}
          getWeakestUnits={getWeakestUnits}
        />
      )}

      {view === 'unitMenu' && (
        <UnitMenu
          unitId={selectedUnit}
          onBack={handleBack}
          onStartQuiz={handleStartQuiz}
          onStartSources={handleStartSources}
          onStartFlashcards={handleStartFlashcards}
          onStartGuide={handleStartGuide}
          onStartWritten={handleStartWritten}
          unitAccuracy={getUnitAccuracy(selectedUnit)}
        />
      )}

      {view === 'quiz' && (
        <Quiz
          unitId={selectedUnit}
          onComplete={handleQuizComplete}
          onBack={handleBack}
        />
      )}

      {view === 'sources' && (
        <Quiz
          unitId={selectedUnit}
          sources
          onComplete={handleQuizComplete}
          onBack={handleBack}
        />
      )}

      {view === 'dbq' && (
        <Dbq
          key={selectedDbq}
          dbqId={selectedDbq}
          bestScore={progress.dbqScores[selectedDbq]}
          onComplete={recordDbq}
          onBack={handleBack}
        />
      )}

      {view === 'exam' && (
        <PracticeExam
          examHistory={progress.examHistory || []}
          onComplete={recordExam}
          onBack={handleBack}
        />
      )}

      {view === 'checkin' && (
        <Quiz
          checkInQuestions={checkInQuestions}
          onComplete={handleCheckInComplete}
          onBack={handleBack}
        />
      )}

      {view === 'flashcards' && (
        <Flashcards
          unitId={selectedUnit}
          onBack={handleBack}
          onStudy={handleFlashcardStudy}
        />
      )}

      {view === 'guide' && (
        <StudyGuide
          unitId={selectedUnit}
          onBack={handleBack}
          onStartQuiz={handleStartQuiz}
          onStartFlashcards={handleStartFlashcards}
        />
      )}

      {view === 'written' && (
        <WrittenPrompt
          unitId={selectedUnit}
          onBack={handleBack}
        />
      )}
    </div>
  );
}

export default App;
