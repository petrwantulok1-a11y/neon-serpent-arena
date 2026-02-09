import React, { useEffect, useRef, useCallback } from 'react';
import { useGameStore } from '@/lib/gameStore';
import { 
  MAP_W, 
  MAP_H, 
  InputData,
  Food,
  Bullet,
  MagicOrb,
  PlayerData,
} from '@/lib/gameConstants';
import { drawSnake } from './SnakeRenderer';
import { drawParticles, updateParticles, spawnParticles } from './ParticleSystem';
import { setParticleCallback, emitInput } from '@/lib/socketManager';
import { setOfflineInput, isOfflineMode, stopOfflineGame } from '@/lib/offlineGame';
import { sounds, startBoostSound, stopBoostSound } from '@/lib/audioManager';

export const GameCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const camRef = useRef({ x: MAP_W / 2, y: MAP_H / 2 });
  const mouseRef = useRef({ x: 0, y: 0, down: false });
  const keysRef = useRef({ space: false, shooting: false, x: false, v: false, escape: false });
  const lastScoreRef = useRef(0);
  const animationRef = useRef<number>();
  
  const isPlaying = useGameStore((state) => state.isPlaying);
  const setPlaying = useGameStore((state) => state.setPlaying);
  const setShowMenu = useGameStore((state) => state.setShowMenu);

  // Set up particle callback
  useEffect(() => {
    setParticleCallback(spawnParticles);
  }, []);

  // Resize handler
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Input handlers
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleMouseDown = () => {
      mouseRef.current.down = true;
    };

    const handleMouseUp = () => {
      mouseRef.current.down = false;
      stopBoostSound();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        keysRef.current.space = true;
      }
      if (e.code === 'KeyC') keysRef.current.shooting = true;
      if (e.code === 'KeyX') keysRef.current.x = true;
      if (e.code === 'KeyV') keysRef.current.v = true;
      if (e.code === 'Escape') {
        // Return to menu
        stopOfflineGame();
        setPlaying(false);
        setShowMenu(true);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') keysRef.current.space = false;
      if (e.code === 'KeyC') keysRef.current.shooting = false;
      if (e.code === 'KeyX') keysRef.current.x = false;
      if (e.code === 'KeyV') keysRef.current.v = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [setPlaying, setShowMenu]);

  // Game loop
  useEffect(() => {
    if (!isPlaying) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set initial canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const gameLoop = () => {
      frameRef.current++;
      
      // Get latest state directly from store
      const currentState = useGameStore.getState();
      const { players, foods, bullets, magicOrbs } = currentState.gameState;
      const currentMyId = currentState.myId;
      const myPlayer = currentMyId ? players[currentMyId] : null;

      // Calculate and send input
      const dx = mouseRef.current.x - canvas.width / 2;
      const dy = mouseRef.current.y - canvas.height / 2;
      const angle = Math.atan2(dy, dx);

      const input: InputData = {
        angle,
        boost: mouseRef.current.down,
        shoot: keysRef.current.shooting,
        lick: keysRef.current.space,
        teleport: keysRef.current.x,
        disguise: keysRef.current.v,
      };

      // Send input to game (offline or online)
      if (isOfflineMode()) {
        setOfflineInput(input);
      } else {
        // Emit input to server for multiplayer
        emitInput(input);
      }

      if (myPlayer) {
        // Play sounds
        if (keysRef.current.space && myPlayer.ammo >= 5) sounds.lick();
        if (keysRef.current.shooting && myPlayer.ammo >= 1) sounds.shoot();

        // Boost sound
        if (mouseRef.current.down && myPlayer.speed > 4.5) {
          startBoostSound();
        } else if (!mouseRef.current.down) {
          stopBoostSound();
        }

        // Coin sound
        if (myPlayer.score > lastScoreRef.current) {
          sounds.coin();
          spawnParticles(myPlayer.x, myPlayer.y, '#00ff00', 5);
          lastScoreRef.current = myPlayer.score;
        }

        // Update camera (smooth follow)
        const camSpeed = 0.1;
        camRef.current.x += (myPlayer.x - camRef.current.x) * camSpeed;
        camRef.current.y += (myPlayer.y - camRef.current.y) * camSpeed;
      }

      // Reset one-shot keys (NOT shooting - it's continuous while held)
      keysRef.current.x = false;
      keysRef.current.space = false;
      keysRef.current.v = false;

      // Clear canvas
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      
      // Dark gradient background
      const bgGradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width
      );
      bgGradient.addColorStop(0, '#0d0d12');
      bgGradient.addColorStop(1, '#050508');
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Apply camera transform
      const cx = canvas.width / 2 - camRef.current.x;
      const cy = canvas.height / 2 - camRef.current.y;
      ctx.translate(cx, cy);

      // Draw grid with subtle glow
      ctx.strokeStyle = 'rgba(0, 210, 255, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 100;
      const startX = Math.floor((camRef.current.x - canvas.width) / gridSize) * gridSize;
      const endX = Math.ceil((camRef.current.x + canvas.width) / gridSize) * gridSize;
      const startY = Math.floor((camRef.current.y - canvas.height) / gridSize) * gridSize;
      const endY = Math.ceil((camRef.current.y + canvas.height) / gridSize) * gridSize;
      
      for (let i = Math.max(0, startX); i <= Math.min(MAP_W, endX); i += gridSize) {
        ctx.beginPath();
        ctx.moveTo(i, Math.max(0, startY));
        ctx.lineTo(i, Math.min(MAP_H, endY));
        ctx.stroke();
      }
      for (let i = Math.max(0, startY); i <= Math.min(MAP_H, endY); i += gridSize) {
        ctx.beginPath();
        ctx.moveTo(Math.max(0, startX), i);
        ctx.lineTo(Math.min(MAP_W, endX), i);
        ctx.stroke();
      }

      // Draw map border with glow
      ctx.shadowColor = 'rgba(0, 210, 255, 0.5)';
      ctx.shadowBlur = 20;
      ctx.strokeStyle = 'rgba(0, 210, 255, 0.4)';
      ctx.lineWidth = 6;
      ctx.strokeRect(0, 0, MAP_W, MAP_H);
      ctx.shadowBlur = 0;

      // Draw food with glow
      foods.forEach((f: Food) => {
        ctx.shadowColor = f.c;
        ctx.shadowBlur = 12;
        ctx.fillStyle = f.c;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      // Update and draw particles
      updateParticles();
      drawParticles(ctx);

      // Draw magic orbs (glowing purple orbs for disguise ability)
      magicOrbs.forEach((orb: MagicOrb) => {
        const pulse = 15 + Math.sin(frameRef.current * 0.15) * 5;
        const glowIntensity = 0.7 + Math.sin(frameRef.current * 0.1) * 0.3;
        
        // Outer glow
        ctx.shadowColor = '#d500f9';
        ctx.shadowBlur = 30;
        
        // Purple gradient fill
        const orbGradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, pulse);
        orbGradient.addColorStop(0, `rgba(213, 0, 249, ${glowIntensity})`);
        orbGradient.addColorStop(0.5, `rgba(170, 0, 255, ${glowIntensity * 0.8})`);
        orbGradient.addColorStop(1, 'rgba(100, 0, 150, 0)');
        
        ctx.fillStyle = orbGradient;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, pulse, 0, Math.PI * 2);
        ctx.fill();
        
        // Inner bright core
        ctx.shadowBlur = 15;
        ctx.fillStyle = `rgba(255, 150, 255, ${glowIntensity})`;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, pulse * 0.4, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      // Draw bullets with glow effect
      bullets.forEach((b: Bullet) => {
        // Outer glow
        ctx.shadowColor = '#ffaa00';
        ctx.shadowBlur = 20;
        
        // Bullet gradient
        const bulletGradient = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, 8);
        bulletGradient.addColorStop(0, '#ffffff');
        bulletGradient.addColorStop(0.4, '#ffdd00');
        bulletGradient.addColorStop(1, '#ff6600');
        
        ctx.fillStyle = bulletGradient;
        ctx.beginPath();
        ctx.arc(b.x, b.y, 6, 0, Math.PI * 2);
        ctx.fill();
        
        // Inner bright core
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(b.x, b.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      // Draw all snakes (disguised players with reduced opacity)
      Object.values(players).forEach((player: PlayerData) => {
        if (!player.isPlaying) return;
        
        // Apply opacity for disguised players (other players see them faded)
        if (player.isDisguised && player.id !== currentMyId) {
          ctx.globalAlpha = 0.3;
        }
        
        drawSnake(ctx, player, player.id === currentMyId, frameRef.current);
        
        ctx.globalAlpha = 1.0;
      });

      animationRef.current = requestAnimationFrame(gameLoop);
    };

    animationRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      id="game-canvas"
      className="fixed inset-0 z-0 cursor-none"
    />
  );
};
