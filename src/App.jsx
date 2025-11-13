import { useState, useEffect } from 'react';
import Quiz from './Quiz';
import Settings from './Settings';

const STORAGE_KEY = 'questionPatternWeights';
const DEFAULT_WEIGHTS = {
  'alphabet -> index': 0.2,
  'index -> alphabet': 0.2,
  'alphabet -> binary': 0.4,
  'binary -> alphabet': 0.4,
  'alphabet -> ternary': 0.4,
  'ternary -> alphabet': 0.4,
};

function loadWeights() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load weights from localStorage:', e);
  }
  return DEFAULT_WEIGHTS;
}

export default function App() {
  const [score, setScore] = useState({right: 0, wrong: 0});
  const [questionPatternWeights, setQuestionPatternWeights] = useState(loadWeights);
  const [showSettings, setShowSettings] = useState(false);

  // Save weights to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(questionPatternWeights));
    } catch (e) {
      console.error('Failed to save weights to localStorage:', e);
    }
  }, [questionPatternWeights]);

  if (showSettings) {
    return <Settings
      questionPatternWeights={questionPatternWeights}
      setQuestionPatternWeights={setQuestionPatternWeights}
      onClose={() => setShowSettings(false)}
    />;
  }

  return <Quiz
    score={score}
    setScore={setScore}
    questionPatternWeights={questionPatternWeights}
    onOpenSettings={() => setShowSettings(true)}
  />;
}
