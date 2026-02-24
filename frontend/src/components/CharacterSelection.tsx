import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

interface CharacterSelectionProps {
  onStart: (striker: 'messi' | 'ronaldo', goalkeeper: 'courtois' | 'neuer') => void;
  onBack: () => void;
}

type StrikerOption = 'messi' | 'ronaldo';
type GoalkeeperOption = 'courtois' | 'neuer';

interface PlayerStat {
  [key: string]: number;
}

const strikers = [
  {
    id: 'messi' as StrikerOption,
    name: 'MESSI',
    fullName: 'Lionel Messi',
    country: 'Argentina',
    number: 10,
    image: '/assets/generated/messi-body.dim_300x500.png',
    kitColor: 'from-sky-400 to-sky-600',
    borderColor: 'border-sky-400',
    glowColor: 'shadow-sky-400/60',
    bgColor: 'bg-sky-900/20',
    stats: { speed: 95, power: 88, accuracy: 98 } as PlayerStat,
    description: 'The GOAT. Unmatched dribbling and precision.',
  },
  {
    id: 'ronaldo' as StrikerOption,
    name: 'RONALDO',
    fullName: 'Cristiano Ronaldo',
    country: 'Portugal',
    number: 7,
    image: '/assets/generated/ronaldo-body.dim_300x500.png',
    kitColor: 'from-red-500 to-red-700',
    borderColor: 'border-red-500',
    glowColor: 'shadow-red-500/60',
    bgColor: 'bg-red-900/20',
    stats: { speed: 97, power: 96, accuracy: 93 } as PlayerStat,
    description: 'Explosive power and unstoppable free kicks.',
  },
];

const goalkeepers = [
  {
    id: 'courtois' as GoalkeeperOption,
    name: 'COURTOIS',
    fullName: 'Thibaut Courtois',
    country: 'Belgium',
    number: 1,
    image: '/assets/generated/courtois-body.dim_300x500.png',
    kitColor: 'from-yellow-400 to-orange-500',
    borderColor: 'border-yellow-400',
    glowColor: 'shadow-yellow-400/60',
    bgColor: 'bg-yellow-900/20',
    stats: { reflexes: 96, reach: 94, positioning: 95 } as PlayerStat,
    description: 'World-class reflexes and commanding presence.',
  },
  {
    id: 'neuer' as GoalkeeperOption,
    name: 'NEUER',
    fullName: 'Manuel Neuer',
    country: 'Germany',
    number: 1,
    image: '/assets/generated/neuer-body.dim_300x500.png',
    kitColor: 'from-red-600 to-gray-800',
    borderColor: 'border-red-600',
    glowColor: 'shadow-red-600/60',
    bgColor: 'bg-red-900/20',
    stats: { reflexes: 94, reach: 96, positioning: 97 } as PlayerStat,
    description: 'The sweeper-keeper. Dominant and fearless.',
  },
];

export default function CharacterSelection({ onStart, onBack }: CharacterSelectionProps) {
  const [step, setStep] = useState<'striker' | 'goalkeeper'>('striker');
  const [selectedStriker, setSelectedStriker] = useState<StrikerOption | null>(null);
  const [selectedGoalkeeper, setSelectedGoalkeeper] = useState<GoalkeeperOption | null>(null);

  const handleStrikerSelect = (id: StrikerOption) => {
    setSelectedStriker(id);
  };

  const handleGoalkeeperSelect = (id: GoalkeeperOption) => {
    setSelectedGoalkeeper(id);
  };

  const handleNext = () => {
    if (step === 'striker' && selectedStriker) {
      setStep('goalkeeper');
    } else if (step === 'goalkeeper' && selectedGoalkeeper && selectedStriker) {
      onStart(selectedStriker, selectedGoalkeeper);
    }
  };

  const handleBack = () => {
    if (step === 'goalkeeper') {
      setStep('striker');
    } else {
      onBack();
    }
  };

  const currentPlayers = step === 'striker' ? strikers : goalkeepers;
  const currentSelected = step === 'striker' ? selectedStriker : selectedGoalkeeper;

  return (
    <div className="min-h-screen bg-stadium-dark flex flex-col relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: "url('/assets/generated/pitch-bg.dim_1920x1080.png')" }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-40 bg-cover bg-top opacity-25"
        style={{ backgroundImage: "url('/assets/generated/crowd-bg.dim_1920x600.png')" }}
      />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-white/10">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-stadium-muted hover:text-white transition-colors font-bold uppercase tracking-wider text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          BACK
        </button>
        <div className="text-center">
          <h1 className="text-white font-black text-xl uppercase tracking-widest">
            {step === 'striker' ? 'CHOOSE YOUR STRIKER' : 'CHOOSE YOUR GOALKEEPER'}
          </h1>
          <div className="flex items-center justify-center gap-2 mt-1">
            <div className={`w-2 h-2 rounded-full ${step === 'striker' ? 'bg-pitch-green' : 'bg-white/40'}`} />
            <div className={`w-2 h-2 rounded-full ${step === 'goalkeeper' ? 'bg-pitch-green' : 'bg-white/40'}`} />
          </div>
        </div>
        <div className="w-16" />
      </header>

      {/* Step indicator */}
      <div className="relative z-10 text-center py-3">
        <span className="text-stadium-muted text-xs uppercase tracking-widest font-semibold">
          STEP {step === 'striker' ? '1' : '2'} OF 2 — {step === 'striker' ? 'STRIKER' : 'GOALKEEPER'}
        </span>
      </div>

      {/* Player cards */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-6">
        <div className="flex flex-col md:flex-row gap-6 md:gap-10 w-full max-w-3xl justify-center">
          {currentPlayers.map((player) => {
            const isSelected = currentSelected === player.id;
            return (
              <button
                key={player.id}
                onClick={() => {
                  if (step === 'striker') handleStrikerSelect(player.id as StrikerOption);
                  else handleGoalkeeperSelect(player.id as GoalkeeperOption);
                }}
                className={`
                  relative flex flex-col items-center rounded-sm border-2 transition-all duration-300 cursor-pointer
                  overflow-hidden w-full md:w-72 group
                  ${isSelected
                    ? `${player.borderColor} shadow-2xl ${player.glowColor} scale-105`
                    : 'border-white/20 hover:border-white/50 hover:scale-102'
                  }
                  ${player.bgColor}
                  bg-stadium-card
                `}
                style={{ minHeight: 420 }}
              >
                {/* Selected badge */}
                {isSelected && (
                  <div className="absolute top-3 right-3 z-20 bg-pitch-green rounded-full p-1">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}

                {/* Kit color bar */}
                <div className={`w-full h-2 bg-gradient-to-r ${player.kitColor}`} />

                {/* Player name above body */}
                <div className="pt-4 pb-2 text-center">
                  <div className="text-3xl font-black text-white tracking-widest uppercase">
                    {player.name}
                  </div>
                  <div className="text-stadium-muted text-xs font-semibold tracking-wider uppercase">
                    {player.country} · #{player.number}
                  </div>
                </div>

                {/* Player body image */}
                <div className="flex-1 flex items-end justify-center px-4 pb-0 relative">
                  <img
                    src={player.image}
                    alt={player.name}
                    className={`h-52 object-contain drop-shadow-2xl transition-transform duration-300 ${isSelected ? 'scale-110' : 'group-hover:scale-105'}`}
                  />
                  {/* Glow under feet */}
                  {isSelected && (
                    <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-4 blur-xl rounded-full bg-gradient-to-r ${player.kitColor} opacity-60`} />
                  )}
                </div>

                {/* Stats */}
                <div className="w-full px-4 py-3 bg-black/30 mt-2">
                  <p className="text-stadium-muted text-xs text-center mb-2 italic">{player.description}</p>
                  <div className="flex gap-2 justify-center">
                    {Object.entries(player.stats).map(([key, val]) => (
                      <div key={key} className="flex flex-col items-center">
                        <span className="text-white font-black text-sm">{val as number}</span>
                        <span className="text-stadium-muted text-xs uppercase tracking-wider">{key.slice(0, 3)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </main>

      {/* Bottom action */}
      <div className="relative z-10 flex justify-center pb-8 px-4">
        <button
          onClick={handleNext}
          disabled={step === 'striker' ? !selectedStriker : !selectedGoalkeeper}
          className="flex items-center gap-3 bg-pitch-green hover:bg-pitch-green-light disabled:bg-white/10 disabled:text-white/30 text-white font-black text-lg uppercase tracking-widest py-4 px-12 rounded-sm transition-all duration-200 shadow-lg shadow-pitch-green/30 hover:shadow-pitch-green/50 hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:scale-100 disabled:shadow-none"
        >
          {step === 'striker' ? (
            <>NEXT: GOALKEEPER <ArrowRight className="w-5 h-5" /></>
          ) : (
            <>KICK OFF! <span className="text-xl">⚽</span></>
          )}
        </button>
      </div>
    </div>
  );
}
