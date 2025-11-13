export default function Settings({ questionPatternWeights, setQuestionPatternWeights, onClose }) {
  const handleWeightChange = (pattern, value) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue >= 0) {
      setQuestionPatternWeights(prev => ({
        ...prev,
        [pattern]: numValue
      }));
    }
  };

  const handleReset = () => {
    const defaultWeights = {
      'alphabet -> index': 0.2,
      'index -> alphabet': 0.2,
      'alphabet -> binary': 0.4,
      'binary -> alphabet': 0.4,
      'alphabet -> ternary': 0.4,
      'ternary -> alphabet': 0.4,
    };
    setQuestionPatternWeights(defaultWeights);
  };

  return (
    <div className="settings-container">
      <header>
        <h1>Settings</h1>
      </header>
      <article className="settings-content">
        <h2>Question Pattern Weights</h2>
        <p className="settings-description">
          Adjust the weights to control how frequently each question type appears.
          Higher weights mean more frequent questions of that type.
        </p>
        <div className="settings-weights">
          {Object.entries(questionPatternWeights).map(([pattern, weight]) => (
            <div key={pattern} className="weight-input-row">
              <label htmlFor={pattern}>{pattern}</label>
              <input
                id={pattern}
                type="number"
                min="0"
                step="0.1"
                value={weight}
                onChange={(e) => handleWeightChange(pattern, e.target.value)}
              />
            </div>
          ))}
        </div>
        <div className="settings-buttons">
          <button onClick={handleReset}>Reset to Defaults</button>
          <button onClick={onClose}>Back to Quiz</button>
        </div>
      </article>
    </div>
  );
}
