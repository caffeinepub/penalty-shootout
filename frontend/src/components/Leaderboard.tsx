import { ArrowLeft, Play, Trophy, Medal } from 'lucide-react';
import { useGetLeaderboard } from '../hooks/useQueries';

interface LeaderboardProps {
  onBack: () => void;
  onPlay: () => void;
}

export default function Leaderboard({ onBack, onPlay }: LeaderboardProps) {
  const { data: entries, isLoading, error } = useGetLeaderboard();

  const getRankIcon = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  return (
    <div className="min-h-screen bg-stadium-dark flex flex-col relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: "url('/assets/generated/pitch-bg.dim_1920x1080.png')" }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-40 bg-cover bg-top opacity-20"
        style={{ backgroundImage: "url('/assets/generated/crowd-bg.dim_1920x600.png')" }}
      />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-white/10">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-stadium-muted hover:text-white transition-colors font-bold uppercase tracking-wider text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          BACK
        </button>
        <div className="flex items-center gap-3">
          <Trophy className="w-6 h-6 text-stadium-gold" />
          <h1 className="text-white font-black text-xl uppercase tracking-widest">GLOBAL LEADERBOARD</h1>
        </div>
        <button
          onClick={onPlay}
          className="flex items-center gap-2 bg-pitch-green hover:bg-pitch-green-light text-white font-black text-sm uppercase tracking-wider px-4 py-2 rounded-sm transition-all hover:scale-105"
        >
          <Play className="w-3 h-3 fill-current" />
          PLAY
        </button>
      </header>

      {/* Content */}
      <main className="relative z-10 flex-1 px-4 py-6 max-w-3xl mx-auto w-full">
        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-stadium-muted text-sm uppercase tracking-widest animate-pulse">
              Loading leaderboard...
            </div>
          </div>
        )}

        {error && (
          <div className="text-red-400 text-center py-10 text-sm">
            Failed to load leaderboard. Please try again.
          </div>
        )}

        {!isLoading && !error && (
          <>
            {/* Column headers */}
            <div className="grid grid-cols-12 gap-2 px-4 py-2 text-stadium-muted text-xs uppercase tracking-widest font-bold mb-2">
              <div className="col-span-1 text-center">RANK</div>
              <div className="col-span-3">PLAYER</div>
              <div className="col-span-2 text-center">STRIKER</div>
              <div className="col-span-3 text-center">GOALKEEPER</div>
              <div className="col-span-2 text-center">LEVEL</div>
              <div className="col-span-1 text-center">GOALS</div>
            </div>

            {/* Entries */}
            <div className="flex flex-col gap-2">
              {entries && entries.length > 0 ? (
                entries.map((entry, index) => {
                  const rank = index + 1;
                  const isTop3 = rank <= 3;
                  return (
                    <div
                      key={`${entry.nickname}-${index}`}
                      className={`
                        grid grid-cols-12 gap-2 items-center px-4 py-3 rounded-sm border transition-all
                        ${isTop3
                          ? 'bg-stadium-gold/10 border-stadium-gold/40 shadow-lg shadow-stadium-gold/10'
                          : 'bg-stadium-card border-white/10 hover:border-white/20'
                        }
                      `}
                    >
                      <div className="col-span-1 text-center font-black text-lg">
                        {typeof getRankIcon(rank) === 'string' && getRankIcon(rank).startsWith('#')
                          ? <span className="text-stadium-muted text-sm">{getRankIcon(rank)}</span>
                          : <span>{getRankIcon(rank)}</span>
                        }
                      </div>
                      <div className="col-span-3">
                        <span className={`font-black uppercase tracking-wider text-sm ${isTop3 ? 'text-stadium-gold' : 'text-white'}`}>
                          {entry.nickname}
                        </span>
                      </div>
                      <div className="col-span-2 text-center">
                        <span className="text-white/70 text-xs uppercase font-semibold">{entry.striker}</span>
                      </div>
                      <div className="col-span-3 text-center">
                        <span className="text-white/70 text-xs uppercase font-semibold">{entry.goalkeeper}</span>
                      </div>
                      <div className="col-span-2 text-center">
                        <span className={`font-black text-lg ${isTop3 ? 'text-stadium-gold' : 'text-pitch-green'}`}>
                          {Number(entry.level)}
                        </span>
                      </div>
                      <div className="col-span-1 text-center">
                        <span className="text-white/80 font-bold text-sm">{Number(entry.goals)}</span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-16">
                  <div className="text-4xl mb-4">⚽</div>
                  <p className="text-stadium-muted text-sm uppercase tracking-widest">
                    No scores yet. Be the first!
                  </p>
                </div>
              )}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-4 text-stadium-muted text-xs border-t border-white/10">
        <span>© {new Date().getFullYear()} Penalty Shootout · Built with ❤️ using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || 'penalty-shootout')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-pitch-green hover:underline"
          >
            caffeine.ai
          </a>
        </span>
      </footer>
    </div>
  );
}
