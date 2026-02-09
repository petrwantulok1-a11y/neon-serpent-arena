import React, { useEffect } from 'react';
import { useGameStore } from '@/lib/gameStore';
import { GameMenu } from '@/components/game/GameMenu';
import { GameCanvas } from '@/components/game/GameCanvas';
import { GameHUD } from '@/components/game/GameHUD';
import { startOfflineGame, stopOfflineGame } from '@/lib/offlineGame';
import { initAudio } from '@/lib/audioManager';

const Index: React.FC = () => {
  const showMenu = useGameStore((state) => state.showMenu);
  const isPlaying = useGameStore((state) => state.isPlaying);
  const skin = useGameStore((state) => state.skin);
  const setPlaying = useGameStore((state) => state.setPlaying);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopOfflineGame();
    };
  }, []);

  const handlePlay = () => {
    initAudio();
    
    // Start offline demo mode (for testing without backend)
    startOfflineGame(skin);
    
    setPlaying(true);
  };

  return (
    <main className="relative w-full h-screen overflow-hidden bg-background">
      {/* Game Canvas - Always rendered but only active when playing */}
      {isPlaying && <GameCanvas />}
      
      {/* Game HUD - Only shown when playing */}
      {isPlaying && <GameHUD />}
      
      {/* Menu - Shown when not playing */}
      {showMenu && <GameMenu onPlay={handlePlay} />}
    </main>
  );
};

export default Index;
