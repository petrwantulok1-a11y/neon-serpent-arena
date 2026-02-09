import { io, Socket } from 'socket.io-client';
import { useGameStore } from './gameStore';
import { GameState, EffectData, InputData } from './gameConstants';
import { sounds } from './audioManager';
import { spawnParticles } from '@/components/game/ParticleSystem';

let socket: Socket | null = null;
let particleCallback: ((x: number, y: number, color: string, count?: number) => void) | null = null;

export function setParticleCallback(cb: (x: number, y: number, color: string, count?: number) => void) {
  particleCallback = cb;
}

export function initSocket(serverUrl: string = ''): Socket {
  if (socket) return socket;

  socket = io(serverUrl, {
    transports: ['websocket', 'polling'],
  });

  socket.on('connect', () => {
    console.log('Connected to server');
  });

  socket.on('init', (data: { id: string; mapW: number; mapH: number }) => {
    useGameStore.getState().setMyId(data.id);
  });

  socket.on('update', (data: GameState) => {
    useGameStore.getState().setGameState(data);
  });

  socket.on('effect', (data: EffectData) => {
    switch (data.type) {
      case 'hit':
        particleCallback?.(data.x, data.y, '#ffcc00', 8);
        sounds.hit();
        break;
      case 'lick':
        particleCallback?.(data.x, data.y, '#ff00ff', 5);
        sounds.lickHit();
        break;
      case 'crash':
        particleCallback?.(data.x, data.y, '#ffffff', 20);
        sounds.crash();
        break;
      case 'powerup':
        particleCallback?.(data.x, data.y, '#00ff00', 10);
        sounds.powerUp();
        break;
      case 'morph':
        particleCallback?.(data.x, data.y, '#00d2ff', 10);
        break;
    }
  });

  socket.on('playSound', (data: { sound: string }) => {
    if (data.sound === 'powerup') sounds.powerUp();
    if (data.sound === 'morph') sounds.morph();
  });

  socket.on('disconnect', () => {
    console.log('Disconnected from server');
  });

  return socket;
}

export function getSocket(): Socket | null {
  return socket;
}

export function emitInput(input: InputData): void {
  socket?.emit('input', input);
}

export function emitPlayerReady(data: {
  selectedSkin: { h: string; b: string; faceId: number };
  speedMultiplier: number;
  ammoMultiplier: number;
}): void {
  socket?.emit('playerReady', data);
}

export function emitSetDbId(userId: number): void {
  socket?.emit('setDbId', userId);
}

export function disconnectSocket(): void {
  socket?.disconnect();
  socket = null;
}
