import { useState } from 'react';
import { MapPin, Globe, Calculator, ScrollText, KeyRound, HelpCircle } from 'lucide-react';
import { checkAnswer } from '../utils/answerCheck';
import './PuzzleRenderer.css';

const TYPE_META = {
  quiz: { label: 'Quiz', icon: HelpCircle },
  word: { label: 'Word Puzzle', icon: ScrollText },
  math: { label: 'BODMAS', icon: Calculator },
  map: { label: 'Map Riddle', icon: MapPin },
  webhunt: { label: 'Web Hunt', icon: Globe },
  cipher: { label: 'Cipher', icon: KeyRound },
};

export default function PuzzleRenderer({ puzzle, index, total, onSolved, accent }) {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState('idle'); // idle | wrong | correct
  const [shake, setShake] = useState(false);
  const meta = TYPE_META[puzzle.type];
  const Icon = meta.icon;

  function triggerWrong() {
    setStatus('wrong');
    setShake(true);
    setTimeout(() => setShake(false), 400);
  }

  function submitText(e) {
    e.preventDefault();
    if (checkAnswer(input, puzzle.answer)) {
      setStatus('correct');
      setTimeout(onSolved, 520);
    } else {
      triggerWrong();
    }
  }

  function submitQuiz(option) {
    if (checkAnswer(option, puzzle.answer)) {
      setStatus('correct');
      setTimeout(onSolved, 520);
    } else {
      triggerWrong();
    }
  }

  const mapsUrl =
    puzzle.type === 'map'
      ? `https://www.google.com/maps/search/?api=1&query=${puzzle.lat},${puzzle.lng}`
      : null;

  return (
    <div className={`puzzle-card ${shake ? 'shake' : ''} ${status}`} style={{ '--puzzle-accent': accent }}>
      <div className="puzzle-eyebrow">
        <Icon size={16} />
        <span>
          {meta.label} &middot; {index + 1} of {total}
        </span>
        {puzzle.isFinal && <span className="puzzle-final-tag">Passkey Puzzle</span>}
      </div>

      {puzzle.type === 'quiz' && (
        <>
          <p className="puzzle-prompt">{puzzle.prompt}</p>
          <div className="quiz-options">
            {puzzle.options.map((opt) => (
              <button key={opt} className="quiz-option" onClick={() => submitQuiz(opt)} disabled={status === 'correct'}>
                {opt}
              </button>
            ))}
          </div>
        </>
      )}

      {puzzle.type === 'word' && puzzle.style === 'anagram' && (
        <>
          <p className="puzzle-prompt">{puzzle.prompt}</p>
          <div className="anagram-letters mono">
            {puzzle.letters.split('').map((ch, i) => (
              <span className="anagram-tile" key={i}>
                {ch}
              </span>
            ))}
          </div>
        </>
      )}

      {puzzle.type === 'word' && puzzle.style === 'riddle' && (
        <p className="puzzle-prompt puzzle-riddle">&ldquo;{puzzle.prompt}&rdquo;</p>
      )}

      {puzzle.type === 'math' && (
        <p className="puzzle-expression mono">{puzzle.expression} = ?</p>
      )}

      {puzzle.type === 'cipher' && (
        <>
          <p className="puzzle-prompt">Method: {puzzle.method}</p>
          {puzzle.hint && <p className="puzzle-hint">Hint: {puzzle.hint}</p>}
          <p className="cipher-text mono">{puzzle.ciphertext}</p>
        </>
      )}

      {puzzle.type === 'map' && (
        <>
          <p className="puzzle-prompt puzzle-riddle">{puzzle.riddle}</p>
          <a className="map-link" href={mapsUrl} target="_blank" rel="noreferrer">
            <MapPin size={16} /> Open coordinates in Google Maps
          </a>
        </>
      )}

      {puzzle.type === 'webhunt' && (
        <>
          <p className="puzzle-prompt">{puzzle.instructions}</p>
          <a className="map-link" href={puzzle.url} target="_blank" rel="noreferrer">
            <Globe size={16} /> Open the article
          </a>
        </>
      )}

      {puzzle.type !== 'quiz' && (
        <form className="answer-form" onSubmit={submitText}>
          <input
            className="mono"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Your answer..."
            autoComplete="off"
            aria-label="Your answer"
          />
          <button type="submit" className="submit-btn" disabled={status === 'correct'}>
            Submit
          </button>
        </form>
      )}

      {status === 'wrong' && <p className="puzzle-feedback wrong">Not quite. Try again.</p>}
      {status === 'correct' && <p className="puzzle-feedback correct">Clue solved!</p>}
    </div>
  );
}
