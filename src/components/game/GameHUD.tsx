import React from 'react';
import { useGameStore } from '@/lib/gameStore';
import { cn } from '@/lib/utils';
import { Shield, Coins, Crosshair, Zap } from 'lucide-react';

export const GameHUD: React.FC = () => {
  const gameState = useGameStore((state) => state.gameState);
  const myId = useGameStore((state) => state.myId);
  
  const player = myId ? gameState.players[myId] : null;

  if (!player) return null;

  const { score, balance, ammo, canDisguise, isDisguised, disguiseTimer } = player;
  
  // Determine which resource is being used for actions
  const usingScore = score > 0;

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-3 animate-fade-in pointer-events-none">
      {/* Score */}
      <div className="glass-strong rounded-xl px-4 py-2 flex items-center gap-3 min-w-[140px]">
        <div className="p-2 rounded-lg bg-primary/20">
          <Shield className="w-5 h-5 text-primary" />
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Score
          </span>
          <span 
            className={cn(
              "text-2xl font-orbitron font-bold transition-colors",
              usingScore ? "text-primary text-glow-cyan" : "text-muted-foreground"
            )}
          >
            {Math.floor(score)}
          </span>
        </div>
      </div>

      {/* Balance */}
      <div className="glass-strong rounded-xl px-4 py-2 flex items-center gap-3 min-w-[140px]">
        <div className="p-2 rounded-lg bg-neon-green/20">
          <Coins className="w-5 h-5 text-neon-green" />
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Balance
          </span>
          <span 
            className={cn(
              "text-2xl font-orbitron font-bold transition-colors",
              !usingScore ? "text-neon-green" : "text-muted-foreground"
            )}
          >
            {Math.floor(balance)}
          </span>
        </div>
      </div>

      {/* Ammo */}
      <div className="glass-strong rounded-xl px-4 py-2 flex items-center gap-3 min-w-[140px]">
        <div className="p-2 rounded-lg bg-neon-orange/20">
          <Crosshair className="w-5 h-5 text-neon-orange" />
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Ammo
          </span>
          <span 
            className={cn(
              "text-2xl font-orbitron font-bold",
              ammo < 10 ? "text-destructive" : "text-neon-orange"
            )}
          >
            {Math.floor(ammo)}
          </span>
        </div>
      </div>

      {/* Mask Indicator */}
      {(canDisguise || isDisguised) && (
        <div 
          className={cn(
            "glass-strong rounded-xl px-4 py-3 text-center transition-all",
            canDisguise && "border-2 border-accent glow-purple animate-pulse-glow"
          )}
        >
          <div className="flex items-center justify-center gap-2">
            <Zap className={cn(
              "w-5 h-5",
              canDisguise ? "text-accent" : "text-primary"
            )} />
            <span className={cn(
              "font-orbitron font-bold text-sm",
              canDisguise ? "text-accent" : "text-primary"
            )}>
              {canDisguise 
                ? "MASK READY [V]" 
                : `DISGUISED: ${(disguiseTimer / 60).toFixed(1)}s`
              }
            </span>
          </div>
        </div>
      )}

      {/* Back to Menu hint */}
      <div className="glass-strong rounded-xl px-4 py-2 text-center mt-4">
        <span className="text-xs text-muted-foreground">
          Press <kbd className="px-1.5 py-0.5 bg-secondary rounded text-primary font-bold">ESC</kbd> for menu
        </span>
      </div>
    </div>
  );
};
