interface LevelDisplayProps {
  level: number;
  round: number;
  totalRounds: number;
}

export default function LevelDisplay({ level, round, totalRounds }: LevelDisplayProps) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="bg-black/60 rounded-sm px-4 py-2 text-center">
        <div className="text-stadium-gold font-black text-2xl tracking-widest uppercase">
          LEVEL {level}
        </div>
        <div className="flex items-center gap-1 justify-center mt-1">
          {Array.from({ length: totalRounds }).map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${
                i < round - 1
                  ? 'bg-pitch-green'
                  : i === round - 1
                  ? 'bg-white animate-pulse'
                  : 'bg-white/20'
              }`}
            />
          ))}
        </div>
        <div className="text-stadium-muted text-xs uppercase tracking-widest mt-1">
          ROUND {round}/{totalRounds}
        </div>
      </div>
    </div>
  );
}
