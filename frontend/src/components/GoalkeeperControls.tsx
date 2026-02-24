interface GoalkeeperControlsProps {
  onDive: (dir: 'left' | 'center' | 'right') => void;
  disabled: boolean;
  opponentShotDir: 'left' | 'center' | 'right' | null;
}

export default function GoalkeeperControls({ onDive, disabled, opponentShotDir }: GoalkeeperControlsProps) {
  const zones = [
    { dir: 'left' as const, label: '← LEFT', emoji: '🧤' },
    { dir: 'center' as const, label: '↑ CENTER', emoji: '🧤' },
    { dir: 'right' as const, label: 'RIGHT →', emoji: '🧤' },
  ];

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-end pb-8 pointer-events-none">
      {/* Instruction */}
      <div className="mb-4 text-center pointer-events-none">
        {disabled ? (
          <p className="text-white/60 text-sm font-semibold uppercase tracking-widest animate-pulse">
            OPPONENT IS PREPARING TO SHOOT...
          </p>
        ) : (
          <p className="text-stadium-gold font-black text-lg uppercase tracking-widest animate-pulse">
            CHOOSE YOUR DIVE DIRECTION!
          </p>
        )}
      </div>

      {/* Dive buttons */}
      <div className="flex gap-4 pointer-events-auto">
        {zones.map(({ dir, label, emoji }) => (
          <button
            key={dir}
            onClick={() => !disabled && onDive(dir)}
            disabled={disabled}
            className={`
              flex flex-col items-center gap-2 px-6 py-4 rounded-sm font-black text-sm uppercase tracking-wider
              transition-all duration-150 border-2
              ${disabled
                ? 'bg-black/30 border-white/20 text-white/30 cursor-not-allowed'
                : 'bg-stadium-gold/20 border-stadium-gold text-stadium-gold hover:bg-stadium-gold/40 hover:scale-110 active:scale-95 cursor-pointer shadow-lg shadow-stadium-gold/20'
              }
            `}
          >
            <span className="text-2xl">{emoji}</span>
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
