import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import CharacterSelection from './components/CharacterSelection';
import GameplayController from './components/GameplayController';
import Leaderboard from './components/Leaderboard';
import MainMenu from './components/MainMenu';
import ScoreSubmission from './components/ScoreSubmission';

export type Screen = 'menu' | 'select' | 'game' | 'score-submit' | 'leaderboard';

export interface GameSession {
  striker: 'messi' | 'ronaldo';
  goalkeeper: 'courtois' | 'neuer';
  highestLevel: number;
  totalGoals: number;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('menu');
  const [session, setSession] = useState<GameSession>({
    striker: 'messi',
    goalkeeper: 'courtois',
    highestLevel: 1,
    totalGoals: 0,
  });

  const handleStartGame = (striker: 'messi' | 'ronaldo', goalkeeper: 'courtois' | 'neuer') => {
    setSession(prev => ({ ...prev, striker, goalkeeper }));
    setScreen('game');
  };

  const handleGameOver = (highestLevel: number, totalGoals: number) => {
    setSession(prev => ({ ...prev, highestLevel, totalGoals }));
    setScreen('score-submit');
  };

  const handleScoreSubmitted = () => {
    setScreen('leaderboard');
  };

  const handleSkipSubmit = () => {
    setScreen('leaderboard');
  };

  return (
    <div className="app-root">
      {screen === 'menu' && (
        <MainMenu
          onPlay={() => setScreen('select')}
          onLeaderboard={() => setScreen('leaderboard')}
        />
      )}
      {screen === 'select' && (
        <CharacterSelection
          onStart={handleStartGame}
          onBack={() => setScreen('menu')}
        />
      )}
      {screen === 'game' && (
        <GameplayController
          striker={session.striker}
          goalkeeper={session.goalkeeper}
          onGameOver={handleGameOver}
          onMenu={() => setScreen('menu')}
        />
      )}
      {screen === 'score-submit' && (
        <ScoreSubmission
          session={session}
          onSubmitted={handleScoreSubmitted}
          onSkip={handleSkipSubmit}
        />
      )}
      {screen === 'leaderboard' && (
        <Leaderboard
          onBack={() => setScreen('menu')}
          onPlay={() => setScreen('select')}
        />
      )}
    </div>
  );
}
