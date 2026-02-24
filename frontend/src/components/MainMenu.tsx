import { Trophy, Play, Volume2 } from 'lucide-react';

interface MainMenuProps {
  onPlay: () => void;
  onLeaderboard: () => void;
}

export default function MainMenu({ onPlay, onLeaderboard }: MainMenuProps) {
  return (
    <div className="min-h-screen bg-stadium-dark flex flex-col items-center justify-center relative overflow-hidden">
      {/* Stadium background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/assets/generated/pitch-bg.dim_1920x1080.png')" }}
      />
      {/* Crowd background */}
      <div
        className="absolute top-0 left-0 right-0 h-48 bg-cover bg-top opacity-30"
        style={{ backgroundImage: "url('/assets/generated/crowd-bg.dim_1920x600.png')" }}
      />

      {/* Floodlight effects */}
      <div className="absolute top-0 left-1/4 w-64 h-96 bg-floodlight opacity-10 blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-64 h-96 bg-floodlight opacity-10 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-8 px-4">
        {/* Logo */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-pitch-green flex items-center justify-center text-2xl shadow-lg shadow-pitch-green/40">
              ⚽
            </div>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter uppercase leading-none">
            PENALTY
          </h1>
          <h2 className="text-4xl md:text-6xl font-black text-pitch-green tracking-widest uppercase">
            SHOOTOUT
          </h2>
          <p className="text-stadium-muted text-sm tracking-widest uppercase mt-2 font-semibold">
            Ultimate Football Challenge
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-4 w-full max-w-xs">
          <button
            onClick={onPlay}
            className="group relative overflow-hidden bg-pitch-green hover:bg-pitch-green-light text-white font-black text-xl uppercase tracking-widest py-5 px-8 rounded-sm transition-all duration-200 shadow-lg shadow-pitch-green/30 hover:shadow-pitch-green/50 hover:scale-105 active:scale-95"
          >
            <span className="flex items-center justify-center gap-3">
              <Play className="w-6 h-6 fill-current" />
              PLAY NOW
            </span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
          </button>

          <button
            onClick={onLeaderboard}
            className="group relative overflow-hidden bg-transparent border-2 border-stadium-gold hover:bg-stadium-gold/10 text-stadium-gold font-black text-xl uppercase tracking-widest py-5 px-8 rounded-sm transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <span className="flex items-center justify-center gap-3">
              <Trophy className="w-6 h-6" />
              LEADERBOARD
            </span>
          </button>
        </div>

        {/* Player previews */}
        <div className="flex gap-8 mt-4">
          <div className="flex flex-col items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
            <img
              src="/assets/generated/messi-body.dim_300x500.png"
              alt="Messi"
              className="h-32 object-contain drop-shadow-lg"
            />
            <span className="text-xs font-black text-white tracking-widest uppercase">MESSI</span>
          </div>
          <div className="flex flex-col items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
            <img
              src="/assets/generated/ronaldo-body.dim_300x500.png"
              alt="Ronaldo"
              className="h-32 object-contain drop-shadow-lg"
            />
            <span className="text-xs font-black text-white tracking-widest uppercase">RONALDO</span>
          </div>
        </div>

        {/* Sound note */}
        <div className="flex items-center gap-2 text-stadium-muted text-xs">
          <Volume2 className="w-3 h-3" />
          <span>Turn on sound for the best experience</span>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-4 left-0 right-0 text-center text-stadium-muted text-xs">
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
