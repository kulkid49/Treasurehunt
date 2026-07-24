import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { Compass, Map, Puzzle } from 'lucide-react';
import './Landing.css';

export default function Landing() {
  const { progress } = useGame();
  const navigate = useNavigate();
  const [isExiting, setIsExiting] = useState(false);
  const completedCount = progress.completedStages.length;

  const handleStart = () => {
    setIsExiting(true);
    setTimeout(() => {
      navigate('/map');
    }, 600); // match fade-out duration
  };

  const titleWords = "The Cartographer's Vault".split(' ');

  return (
    <div className={`landing-page ${isExiting ? 'is-exiting' : ''}`}>
      {/* Background layer */}
      <div className="landing-bg">
        <div className="bg-texture" />
        <svg className="bg-path" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M10,90 Q40,80 30,50 T80,10" className="dotted-path" />
          <circle cx="80" cy="10" r="1.5" className="path-dot" />
          <path d="M8,88 L12,92 M12,88 L8,92" stroke="currentColor" strokeWidth="0.5" className="path-x" />
        </svg>
        <Compass size={400} className="bg-compass-watermark" />
        <div className="dust-particles">
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className="dust-mote" style={{ '--i': i }} />
          ))}
        </div>
      </div>

      <div className="landing-content">
        <div className="seal-container">
          <div className="landing-seal stamp-in">
             <Map size={32} />
          </div>
        </div>

        <div className="hero-text">
          <p className="eyebrow fade-rise-1">An Expedition in 50 Stages</p>
          <h1 className="main-title">
            {titleWords.map((word, wIndex) => (
              <span key={wIndex} className="title-word">
                {word.split('').map((char, cIndex) => (
                   <span key={cIndex} className={`char fade-rise-${(wIndex * 2 + cIndex) % 5 + 2}`}>
                     {char}
                   </span>
                ))}
                &nbsp;
              </span>
            ))}
          </h1>
          <p className="tagline fade-rise-6">
            Fifty stages. Fifty treasures. Each door opens the next.
          </p>
        </div>

        <div className="cta-container fade-rise-7">
          {completedCount > 0 && (
            <p className="progress-text">{completedCount} of 50 stages claimed</p>
          )}
          <button className="cta-btn idle-pulse" onClick={handleStart}>
            {completedCount > 0 ? "Continue the Hunt" : "Begin the Hunt"}
          </button>
        </div>

        <div className="teaser-chips fade-rise-8">
          <div className="chip">
            <Map size={14} /> 50 Stages
          </div>
          <div className="chip">
            <Puzzle size={14} /> 6 Puzzle Types
          </div>
          <div className="chip">
            <Compass size={14} /> Real-World Clues
          </div>
        </div>
      </div>
    </div>
  );
}
