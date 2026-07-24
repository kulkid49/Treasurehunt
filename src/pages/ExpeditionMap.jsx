import { Link } from 'react-router-dom';
import { Lock, Check, Compass, RotateCcw } from 'lucide-react';
import { TRAIL } from '../data/stages';
import { useGame } from '../context/GameContext';
import './ExpeditionMap.css';

export default function ExpeditionMap() {
  const { isStageUnlocked, isStageCompleted, resetProgress, progress } = useGame();
  const completedCount = progress.completedStages.length;
  const trailStyle = { '--trail-progress': `${Math.max(0, (completedCount / 49) * 100)}%` };

  return (
    <div className="map-page">
      <header className="map-header">
        <Compass size={30} className="map-header-icon" />
        <h1>The Cartographer&rsquo;s Vault</h1>
        <p className="map-sub">
          Fifty stages. Fifty treasures. Each door opens the next.
        </p>
        <p className="map-progress">
          {completedCount} of 50 stages claimed
        </p>
        {completedCount > 0 && (
          <button className="reset-btn" onClick={() => {
            if (confirm('Reset all progress? This cannot be undone.')) resetProgress();
          }}>
            <RotateCcw size={13} /> Reset progress
          </button>
        )}
      </header>

      <ol className="trail" style={trailStyle}>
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
  );
}
