import React from 'react';
import { useGameStore } from '@/lib/gameStore';
import { SnakePreview } from './SnakePreview';
import { FaceSelector } from './FaceSelector';
import { ColorSelector } from './ColorSelector';
import { ControlsHelp } from './ControlsHelp';
import { AuthModal } from './AuthModal';
import { Button } from '@/components/ui/button';
import { SNAKE_COLORS } from '@/lib/gameConstants';
import { Play, User, LogOut, Coins } from 'lucide-react';

interface GameMenuProps {
  onPlay: () => void;
}

export const GameMenu: React.FC<GameMenuProps> = ({ onPlay }) => {
  const { 
    skin, 
    setSkin, 
    isLoggedIn, 
    currentUser, 
    showAuthModal, 
    setShowAuthModal,
    logout,
  } = useGameStore();

  const handleFaceSelect = (faceId: number) => {
    setSkin({ faceId });
  };

  const handleHeadColorSelect = (color: string) => {
    setSkin({ h: color });
  };

  const handleBodyColorSelect = (color: string) => {
    setSkin({ b: color });
  };

  return (
    <div className="fixed inset-0 z-40 gradient-radial-dark overflow-auto">
      <div className="min-h-screen flex flex-col items-center py-10 px-4">
        {/* Header */}
        <header className="text-center mb-8 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-orbitron font-black tracking-wider">
            <span className="bg-gradient-to-r from-primary via-neon-blue to-primary bg-clip-text text-transparent text-glow-cyan">
              SNAKE.IO
            </span>
            <span className="block text-2xl md:text-3xl mt-2 bg-gradient-to-r from-accent to-neon-pink bg-clip-text text-transparent">
              RPG
            </span>
          </h1>
          <p className="text-muted-foreground text-sm tracking-[0.3em] mt-3 uppercase">
            Customize • Upgrade • Fight
          </p>
        </header>

        {/* Main content */}
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          {/* Left Column - Account & Play */}
          <div className="space-y-4">
            {/* Account Panel */}
            <div className="glass-strong rounded-2xl p-5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
                Account
              </h3>
              
              {isLoggedIn && currentUser ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-secondary/50 rounded-xl">
                    <div className="p-2 rounded-full bg-primary/20">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{currentUser.username}</p>
                      <p className="text-xs text-muted-foreground">Logged in</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 p-3 bg-secondary/50 rounded-xl">
                    <Coins className="w-5 h-5 text-neon-yellow" />
                    <span className="font-orbitron font-bold text-neon-yellow">
                      {Math.floor(currentUser.balance)}
                    </span>
                    <span className="text-xs text-muted-foreground">coins</span>
                  </div>
                  
                  <Button
                    variant="outline"
                    onClick={logout}
                    className="w-full border-border hover:border-destructive hover:text-destructive"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <Button
                    onClick={() => setShowAuthModal(true)}
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    <User className="w-4 h-4 mr-2" />
                    Login / Register
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    Play as guest or login to save progress
                  </p>
                </div>
              )}
            </div>

            {/* Play Button */}
            <Button
              onClick={onPlay}
              className="w-full h-16 text-2xl font-orbitron font-black gradient-primary hover:opacity-90 transition-all glow-cyan animate-pulse-glow"
            >
              <Play className="w-8 h-8 mr-3 fill-current" />
              PLAY
            </Button>
          </div>

          {/* Center Column - Preview */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative glass-strong rounded-2xl p-4 w-full max-w-[450px]">
              {/* Coins badge */}
              {isLoggedIn && currentUser && (
                <div className="absolute top-3 right-3 z-10 flex items-center gap-2 px-3 py-1.5 bg-background/80 rounded-full border border-neon-yellow/50">
                  <Coins className="w-4 h-4 text-neon-yellow" />
                  <span className="font-orbitron font-bold text-sm text-neon-yellow">
                    {Math.floor(currentUser.balance)}
                  </span>
                </div>
              )}
              
              <SnakePreview skin={skin} className="w-full" />
            </div>
          </div>

          {/* Right Column - Customization */}
          <div className="space-y-4">
            {/* Face Selector */}
            <div className="glass-strong rounded-2xl p-5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
                Funny Faces
              </h3>
              <FaceSelector skin={skin} onSelect={handleFaceSelect} />
            </div>

            {/* Color Selector */}
            <div className="glass-strong rounded-2xl p-5 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">
                Colors
              </h3>
              <ColorSelector
                type="head"
                selectedColor={skin.h}
                onSelect={handleHeadColorSelect}
                label="Head"
              />
              <ColorSelector
                type="body"
                selectedColor={skin.b}
                onSelect={handleBodyColorSelect}
                label="Body"
              />
            </div>
          </div>
        </div>

        {/* Controls Help */}
        <div className="mt-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <ControlsHelp />
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </div>
  );
};
