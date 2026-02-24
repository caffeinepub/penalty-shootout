import { useState } from 'react';
import { Trophy, ArrowRight, X } from 'lucide-react';
import { useSubmitScore } from '../hooks/useQueries';
import { GameSession } from '../App';

interface ScoreSubmissionProps {
  session: GameSession;
  onSubmitted: () => void;
  onSkip: () => void;
}

export default function ScoreSubmission({ session, onSubmitted, onSkip }: ScoreSubmissionProps) {
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const { mutate: submitScore, isPending } = useSubmitScore();

  const handleSubmit = () => {
    const trimmed = nickname.trim();
    if (!trimmed) {
      setError('Please enter a nickname');
      return;
    }
    if (trimmed.length < 2) {
      setError('Nickname must be at least 2 characters');
      return;
    }
    if (trimmed.length > 20) {
      setError('Nickname must be 20 characters or less');
      return;
    }
    setError('');

    submitScore(
      {
        nickname: trimmed,
        striker: session.striker,
        goalkeeper: session.goalkeeper,
        level: BigInt(session.highestLevel),
        goals: BigInt(session.totalGoals),
      },
      {
        onSuccess: () => {
          onSubmitted();
        },
        onError: (err: unknown) => {
          const msg = err instanceof Error ? err.message : 'Failed to submit score';
          if (msg.includes('Nickname already used')) {
            setError('This nickname is already taken. Try another!');
          } else {
            setError('Failed to submit. Please try again.');
          }
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-stadium-dark flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: "url('/assets/generated/pitch-bg.dim_1920x1080.png')" }}
      />

      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-stadium-card border border-white/20 rounded-sm p-8 shadow-2xl">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="text-5xl mb-3">🏆</div>
            <h2 className="text-3xl font-black text-white uppercase tracking-widest">GAME OVER!</h2>
            <p className="text-stadium-muted text-sm uppercase tracking-wider mt-1">Submit your score to the leaderboard</p>
          </div>

          {/* Stats */}
          <div className="bg-black/40 rounded-sm p-4 mb-6 grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-3xl font-black text-stadium-gold">{session.highestLevel}</div>
              <div className="text-stadium-muted text-xs uppercase tracking-wider">HIGHEST LEVEL</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-pitch-green">{session.totalGoals}</div>
              <div className="text-stadium-muted text-xs uppercase tracking-wider">TOTAL GOALS</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-black text-white uppercase">{session.striker}</div>
              <div className="text-stadium-muted text-xs uppercase tracking-wider">STRIKER</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-black text-white uppercase">{session.goalkeeper}</div>
              <div className="text-stadium-muted text-xs uppercase tracking-wider">GOALKEEPER</div>
            </div>
          </div>

          {/* Nickname input */}
          <div className="mb-4">
            <label className="block text-white font-bold text-sm uppercase tracking-wider mb-2">
              YOUR NICKNAME
            </label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => { setNickname(e.target.value); setError(''); }}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="Enter nickname..."
              maxLength={20}
              className="w-full bg-black/50 border border-white/30 focus:border-pitch-green text-white font-bold text-lg px-4 py-3 rounded-sm outline-none transition-colors placeholder:text-white/30 uppercase tracking-wider"
            />
            {error && (
              <p className="text-red-400 text-xs mt-1 font-semibold">{error}</p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3">
            <button
              onClick={handleSubmit}
              disabled={isPending}
              className="flex items-center justify-center gap-2 bg-pitch-green hover:bg-pitch-green-light disabled:bg-white/10 disabled:text-white/30 text-white font-black text-lg uppercase tracking-widest py-4 px-8 rounded-sm transition-all hover:scale-105 active:scale-95 disabled:scale-100 shadow-lg shadow-pitch-green/30"
            >
              {isPending ? (
                <span className="animate-pulse">SUBMITTING...</span>
              ) : (
                <>SUBMIT SCORE <Trophy className="w-5 h-5" /></>
              )}
            </button>
            <button
              onClick={onSkip}
              className="flex items-center justify-center gap-2 text-stadium-muted hover:text-white font-bold text-sm uppercase tracking-wider py-2 transition-colors"
            >
              <X className="w-4 h-4" />
              SKIP & VIEW LEADERBOARD
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
