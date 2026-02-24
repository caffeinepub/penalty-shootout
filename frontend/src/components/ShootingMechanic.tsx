import { useRef, useEffect, useState, useCallback } from 'react';
import { ShotResult } from './GameplayController';

interface ShootingMechanicProps {
  onShoot: (shot: ShotResult) => void;
}

export default function ShootingMechanic({ onShoot }: ShootingMechanicProps) {
  const [isHolding, setIsHolding] = useState(false);
  const [arrowY, setArrowY] = useState(50); // 0-100 percentage
  const [arrowX, setArrowX] = useState(50); // 0-100 percentage
  const [power, setPower] = useState(0);
  const [hasShot, setHasShot] = useState(false);

  const holdStartRef = useRef<number>(0);
  const animFrameRef = useRef<number>(0);
  const arrowYRef = useRef(50);
  const arrowXRef = useRef(50);
  const arrowDirRef = useRef(1); // 1 or -1
  const arrowXDirRef = useRef(1);
  const powerRef = useRef(0);
  const holdTimeRef = useRef(0);

  const animate = useCallback(() => {
    if (!holdStartRef.current) return;

    const elapsed = (Date.now() - holdStartRef.current) / 1000;
    holdTimeRef.current = elapsed;

    // Power builds up over 2 seconds
    const newPower = Math.min(elapsed / 2, 1);
    powerRef.current = newPower;
    setPower(newPower);

    // Arrow oscillates faster as power increases
    const speed = 30 + newPower * 80;
    arrowYRef.current += arrowDirRef.current * speed * 0.016;
    if (arrowYRef.current >= 100) { arrowYRef.current = 100; arrowDirRef.current = -1; }
    if (arrowYRef.current <= 0) { arrowYRef.current = 0; arrowDirRef.current = 1; }

    // Horizontal arrow also oscillates
    const xSpeed = 20 + newPower * 50;
    arrowXRef.current += arrowXDirRef.current * xSpeed * 0.016;
    if (arrowXRef.current >= 100) { arrowXRef.current = 100; arrowXDirRef.current = -1; }
    if (arrowXRef.current <= 0) { arrowXRef.current = 0; arrowXDirRef.current = 1; }

    setArrowY(arrowYRef.current);
    setArrowX(arrowXRef.current);

    animFrameRef.current = requestAnimationFrame(animate);
  }, []);

  const startHold = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    if (hasShot) return;
    holdStartRef.current = Date.now();
    arrowYRef.current = 50;
    arrowXRef.current = 50;
    arrowDirRef.current = 1;
    arrowXDirRef.current = 1;
    setIsHolding(true);
    animFrameRef.current = requestAnimationFrame(animate);
  }, [animate, hasShot]);

  const releaseShot = useCallback(() => {
    if (!isHolding || hasShot) return;
    cancelAnimationFrame(animFrameRef.current);
    setIsHolding(false);
    setHasShot(true);

    const finalPower = powerRef.current;
    const finalY = arrowYRef.current;
    const finalX = arrowXRef.current;

    // Determine direction from horizontal arrow position
    let direction: 'left' | 'center' | 'right';
    if (finalX < 33) direction = 'left';
    else if (finalX > 66) direction = 'right';
    else direction = 'center';

    // Determine height from vertical arrow position
    let height: 'low' | 'mid' | 'high';
    if (finalY < 33) height = 'high'; // top of screen = high shot
    else if (finalY > 66) height = 'low';
    else height = 'mid';

    onShoot({ direction, height, power: finalPower, scored: false });
  }, [isHolding, hasShot, onShoot]);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Goal area visualization - where the arrow points
  const goalX = (arrowX / 100) * 100; // 0-100%
  const goalY = (arrowY / 100) * 100; // 0-100%

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-end pb-8 select-none">
      {/* Goal targeting overlay */}
      {isHolding && (
        <div className="absolute inset-0 pointer-events-none">
          {/* Goal frame overlay */}
          <div
            className="absolute border-2 border-white/30"
            style={{
              left: '25%',
              right: '25%',
              top: '20%',
              height: '30%',
            }}
          >
            {/* Crosshair/target */}
            <div
              className="absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2 transition-none"
              style={{
                left: `${arrowX}%`,
                top: `${arrowY}%`,
              }}
            >
              <div className="w-full h-full border-2 border-pitch-green rounded-full animate-ping opacity-75" />
              <div className="absolute inset-1 border-2 border-white rounded-full" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-1 h-1 bg-white rounded-full" />
              </div>
            </div>

            {/* Zone indicators */}
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-20">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="border border-white/30" />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Power bar */}
      {isHolding && (
        <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
          <span className="text-white text-xs font-black uppercase tracking-wider">POWER</span>
          <div className="w-4 h-48 bg-black/50 rounded-full border border-white/30 overflow-hidden flex flex-col-reverse">
            <div
              className="w-full transition-none rounded-full"
              style={{
                height: `${power * 100}%`,
                background: power < 0.4
                  ? '#4ade80'
                  : power < 0.7
                  ? '#facc15'
                  : '#ef4444',
              }}
            />
          </div>
          <span className="text-white text-xs font-black">{Math.round(power * 100)}%</span>
        </div>
      )}

      {/* Direction arrow indicator */}
      {isHolding && (
        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
          <span className="text-white text-xs font-black uppercase tracking-wider">AIM</span>
          <div className="w-12 h-48 bg-black/50 rounded-full border border-white/30 relative overflow-hidden">
            {/* Vertical arrow */}
            <div
              className="absolute left-1/2 -translate-x-1/2 w-3 h-3 bg-pitch-green rounded-full shadow-lg shadow-pitch-green/50 transition-none"
              style={{ top: `${arrowY}%`, transform: 'translate(-50%, -50%)' }}
            />
            {/* Center line */}
            <div className="absolute left-0 right-0 top-1/2 h-px bg-white/20" />
          </div>
        </div>
      )}

      {/* Shoot button */}
      {!hasShot && (
        <div className="flex flex-col items-center gap-3 z-10">
          {!isHolding && (
            <p className="text-white/70 text-sm font-semibold uppercase tracking-widest animate-pulse">
              HOLD TO AIM · RELEASE TO SHOOT
            </p>
          )}
          {isHolding && (
            <p className="text-pitch-green font-black text-lg uppercase tracking-widest animate-pulse">
              RELEASE TO SHOOT!
            </p>
          )}
          <button
            onMouseDown={startHold}
            onMouseUp={releaseShot}
            onTouchStart={startHold}
            onTouchEnd={releaseShot}
            onMouseLeave={isHolding ? releaseShot : undefined}
            className={`
              w-32 h-32 rounded-full font-black text-white text-lg uppercase tracking-wider
              transition-all duration-100 select-none touch-none
              flex items-center justify-center
              ${isHolding
                ? 'bg-red-500 scale-95 shadow-2xl shadow-red-500/50 border-4 border-red-300'
                : 'bg-pitch-green hover:bg-pitch-green-light shadow-2xl shadow-pitch-green/40 border-4 border-pitch-green-light hover:scale-105 active:scale-95'
              }
            `}
          >
            <span className="text-4xl">⚽</span>
          </button>
        </div>
      )}
    </div>
  );
}
