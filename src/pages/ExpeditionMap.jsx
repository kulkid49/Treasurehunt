import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Check, Compass, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { TRAIL } from '../data/stages';
import { useGame } from '../context/GameContext';
import { toggleMute, soundState } from '../utils/soundManager';
import './ExpeditionMap.css';

export default function ExpeditionMap() {
  const { isStageUnlocked, isStageCompleted, resetProgress, progress } = useGame();
  const completedCount = progress.completedStages.length;
  const [displayCount, setDisplayCount] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [muted, setMuted] = useState(soundState.isMuted);

  useEffect(() => {
    setMounted(true);
    let start = 0;
    const duration = 1000;
    const startTime = performance.now();
    
    const animateCount = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutQuart
      const ease = 1 - Math.pow(1 - progress, 4);
      setDisplayCount(Math.round(ease * completedCount));
      
      if (progress < 1) {
        requestAnimationFrame(animateCount);
      }
    };
    requestAnimationFrame(animateCount);
  }, [completedCount]);

  const handleMute = () => {
    setMuted(toggleMute());
  };

  const trailProgress = mounted ? Math.max(0, (completedCount / 49) * 100) : 0;
  // SVG path length is approx 1000 for percentage math
  const strokeDashoffset = 1000 - (trailProgress / 100) * 1000;

  return (
    <div className="map-page">
      <header className="map-header">
        <Compass size={30} className="map-header-icon" />
        <h1>The Cartographer&rsquo;s Vault</h1>
        <p className="map-sub">
          Fifty stages. Fifty treasures. Each door opens the next.
        </p>
        <p className="map-progress">
          {displayCount} of 50 stages claimed
        </p>
        {completedCount > 0 && (
          <button className="reset-btn" onClick={() => {
            if (confirm('Reset all progress? This cannot be undone.')) resetProgress();
          }}>
            <RotateCcw size={13} /> Reset progress
          </button>
        )}
        <button className="reset-btn mute-btn" onClick={handleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
          {muted ? <VolumeX size={13} /> : <Volume2 size={13} />} {muted ? 'Muted' : 'Sound On'}
        </button>
      </header>

      <div className="trail-container">
        <svg className="trail-svg" viewBox="0 0 10 1000" preserveAspectRatio="none">
          <defs>
            <linearGradient id="trailGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--brass-bright)" />
              <stop offset="100%" stopColor="var(--wax-bright)" />
            </linearGradient>
          </defs>
          <line x1="5" y1="0" x2="5" y2="1000" className="trail-bg-line" />
          <line x1="5" y1="0" x2="5" y2="1000" className="trail-progress-line" 
                style={{ strokeDashoffset, strokeDasharray: 1000 }} />
        </svg>
        <ol className="trail">
        {TRAIL.map((stage, i) => {
          const unlocked = isStageUnlocked(stage.id);
          const completed = isStageCompleted(stage.id);
          const side = i % 2 === 0 ? 'left' : 'right';
          const isNext = unlocked && !completed;
          const nodeClass = completed ? 'completed' : unlocked ? 'unlocked' : 'locked';

          const content = (
            <>
              <div className={`node ${nodeClass}`}>
                {completed ? <Check size={18} /> : unlocked ? stage.id : <Lock size={14} />}
                {unlocked && stage.playable && stage.tagline && (
                  <div className="node-tooltip">{stage.tagline}</div>
                )}
              </div>
              <div className="node-label">
                <span className="node-number mono">Stage {stage.id}</span>
                <span className="node-title">
                  {stage.playable || completed || unlocked ? stage.title : 'Uncharted'}
                </span>
                {!stage.playable && (
                  <span className="node-note">
                    {unlocked ? 'In the works' : 'Awaiting a key'}
                  </span>
                )}
              </div>
            </>
          );

          return (
            <li key={stage.id} className={`trail-item ${side} ${completed ? 'is-completed' : ''} ${isNext ? 'is-next' : ''}`}>
              {unlocked && stage.playable ? (
                <Link to={`/stage/${stage.id}`} className="trail-link">
                  {content}
                </Link>
              ) : (
                <div className="trail-link disabled">{content}</div>
              )}
            </li>
          );
        })}
        </ol>
      </div>
    </div>
  );
}
