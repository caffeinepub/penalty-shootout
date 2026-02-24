import { Trophy, ArrowRight, Home } from 'lucide-react';

interface LevelCompleteProps {
  level: number;
  playerGoals: number;
  opponentGoals: number;
  onNextLevel: () => void;
  onQuit: () => void;
}

export default function LevelComplete({
  level,
  playerGoals,
  opponentGoals,
  onNextLevel,
  onQuit,
}: LevelCompleteProps) {
  const won = playerGoals >= opponentGoals;

  return (
    <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50">
      <div className="bg-stadium-card border border-white/20 rounded-sm p-8 max-w-sm w-full mx-4 text-center shadow-2xl">
        {/* Trophy */}
        <div className={`text-6xl mb-4 ${won ? 'animate-bounce' : ''}`}>
          {won ? '🏆' : '😤'}
        </div>

        <h2 className={`text-3xl font-black uppercase tracking-widest mb-1 ${won ? 'text-stadium-gold' : 'text-red-400'}`}>
          {won ? 'LEVEL COMPLETE!' : 'LEVEL DONE!'}
        </h2>
        <p className="text-stadium-muted text-sm uppercase tracking-wider mb-6">
          Level {level} Finished
        </p>

        {/* Score */}
        <div className="bg-black/40 rounded-sm p-4 mb-6">
          <div className="text-5xl font-black text-white tracking-wider mb-2">
            {playerGoals} — {opponentGoals}
          </div>
          <div className="flex justify-between text-xs text-stadium-muted uppercase tracking-wider">
            <span>YOU</span>
            <span>OPPONENT</span>
          </div>
        </div>

        {/* Next level info */}
        <div className="text-stadium-muted text-xs mb-6">
          <span className="text-white font-bold">NEXT: LEVEL {level + 1}</span>
          {' '}— Difficulty increases!
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={onNextLevel}
            className="flex items-center justify-center gap-2 bg-pitch-green hover:bg-pitch-green-light text-white font-black text-lg uppercase tracking-widest py-4 px-8 rounded-sm transition-all hover:scale-105 active:scale-95 shadow-lg shadow-pitch-green/30"
          >
            NEXT LEVEL <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={onQuit}
            className="flex items-center justify-center gap-2 bg-transparent border border-white/30 hover:border-white/60 text-white/60 hover:text-white font-bold text-sm uppercase tracking-widest py-3 px-8 rounded-sm transition-all"
          >
            <Home className="w-4 h-4" />
            QUIT & SUBMIT SCORE
          </button>
        </div>
      </div>
    </div>
  );
}
