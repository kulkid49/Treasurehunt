import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Gem, Sparkles } from 'lucide-react';
import { getStage } from '../data/stages';
import { getThemeSkin } from '../utils/themeSkins';
import { useGame } from '../context/GameContext';
import PuzzleRenderer from '../components/PuzzleRenderer';
import { playThunk, playChime } from '../utils/soundManager';
import './StagePlay.css';

export default function StagePlay() {
  const { stageId } = useParams();
  const navigate = useNavigate();
  const { isStageUnlocked, isStageCompleted, getPuzzleIndex, setPuzzleIndex, completeStage } =
    useGame();

  const stage = getStage(stageId);
  const numericId = Number(stageId);
  const unlocked = isStageUnlocked(numericId);
  const alreadyCompleted = isStageCompleted(numericId);

  const [started, setStarted] = useState(alreadyCompleted);
  const [index, setIndex] = useState(alreadyCompleted ? stage?.puzzles.length ?? 0 : getPuzzleIndex(numericId));
  const [justCompleted, setJustCompleted] = useState(false);

  useEffect(() => {
    setStarted(alreadyCompleted);
    setIndex(alreadyCompleted ? stage?.puzzles.length ?? 0 : getPuzzleIndex(numericId));
    setJustCompleted(false);
  }, [numericId]);

  const skin = getThemeSkin(stage?.theme);
  
  // Use explicit stage accent if available, fallback to skin
  const stageAccent = stage?.accentColor || skin.accent;
  const themeStyle = { 
    '--stage-accent': stageAccent, 
    '--stage-bg': skin.gradient 
  };

  if (!stage || !unlocked) {
    return (
      <div className="stage-page">
        <div className="stage-shell">
          <p>This stage isn&rsquo;t reachable yet.</p>
          <Link to="/map" className="back-link">
            <ArrowLeft size={15} /> Back to the map
          </Link>
        </div>
      </div>
    );
  }

  const done = index >= stage.puzzles.length;

  function handleSolved() {
    const next = index + 1;
    if (next >= stage.puzzles.length) {
      completeStage(numericId);
      setJustCompleted(true);
      playThunk();
      setTimeout(playChime, 700);
    } else {
      setPuzzleIndex(numericId, next);
    }
    setIndex(next);
  }

  return (
    <div className={`stage-page theme-${skin.name}`} style={themeStyle}>
      <div className="theme-motif" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i}>{skin.motif}</span>
        ))}
      </div>
      <div className="stage-header-bar">
        <Link to="/map" className="back-link">
          <ArrowLeft size={15} /> Expedition map
        </Link>
        {started && !done && (
          <div className="stage-progress-dots">
            {stage.puzzles.map((_, i) => (
              <span key={i} className={`progress-dot ${i < index ? 'solved' : i === index ? 'current' : ''}`} />
            ))}
          </div>
        )}
      </div>

      {!started && !done && (
        <div className="stage-intro enter-stage">
          <span className="stage-theme mono">{stage.theme}</span>
          <h1>{stage.title}</h1>
          <p className="stage-tagline">{stage.tagline}</p>
          <p className="stage-count">{stage.puzzles.length} puzzles stand between you and the treasure.</p>
          <button className="begin-btn" onClick={() => setStarted(true)}>
            Begin
          </button>
        </div>
      )}

      {started && !done && (
        <div className="stage-play" key={`play-${index}`}>
          <p className="stage-title-mini">{stage.title}</p>
          <PuzzleRenderer
            key={index}
            puzzle={stage.puzzles[index]}
            index={index}
            total={stage.puzzles.length}
            onSolved={handleSolved}
            accent={skin.accent}
          />
        </div>
      )}

      {done && (
        <div className="treasure-reveal enter-stage">
          <div className={`seal ${justCompleted ? 'stamp-in' : ''}`}>
            <Gem size={34} />
            {justCompleted && (
              <div className="particle-burst">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span key={i} className="burst-spark" style={{'--i': i}}></span>
                ))}
              </div>
            )}
          </div>
          <h2>Stage Cleared</h2>
          <p className="treasure-name" style={{
            animation: justCompleted ? `typewriter ${stage.treasure.length * 0.05}s steps(${stage.treasure.length}) forwards` : 'none',
            margin: '0 auto 0.6rem',
            clipPath: justCompleted ? 'inset(0 100% 0 0)' : 'none'
          }}>
            <Sparkles size={16} /> <span className="treasure-text-reveal">{stage.treasure}</span>
          </p>
          <p className="treasure-caption" style={{
             opacity: justCompleted ? 0 : 1,
             animation: justCompleted ? 'fade-in 1s ease forwards 1.5s' : 'none'
          }}>The passkey held true. This treasure is yours.</p>
          <div className="reveal-actions" style={{
             opacity: justCompleted ? 0 : 1,
             animation: justCompleted ? 'fade-in 1s ease forwards 2s' : 'none'
          }}>
            <Link to="/map" className="begin-btn secondary">
              Return to the map
            </Link>
            {getStage(numericId + 1) && (
              <button className="begin-btn" onClick={() => navigate(`/stage/${numericId + 1}`)}>
                Next stage &rarr;
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
