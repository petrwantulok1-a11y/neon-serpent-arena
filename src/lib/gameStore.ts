import { create } from 'zustand';
import { SnakeSkin, GameState, PlayerData, SNAKE_COLORS } from './gameConstants';

interface User {
  id: number;
  username: string;
  balance: number;
  faceId: number;
  headColor: string;
  bodyColor: string;
  speedMultiplier?: number;
  ammoMultiplier?: number;
}

interface GameStore {
  // Auth state
  currentUser: User | null;
  isLoggedIn: boolean;
  authError: string | null;
  
  // Game state
  isPlaying: boolean;
  myId: string | null;
  gameState: GameState;
  
  // Player customization
  skin: SnakeSkin;
  coins: number;
  
  // UI state
  showMenu: boolean;
  showAuthModal: boolean;
  authMode: 'login' | 'register';
  
  // Actions
  setUser: (user: User | null) => void;
  setAuthError: (error: string | null) => void;
  setSkin: (skin: Partial<SnakeSkin>) => void;
  setPlaying: (playing: boolean) => void;
  setMyId: (id: string) => void;
  setGameState: (state: GameState) => void;
  setShowMenu: (show: boolean) => void;
  setShowAuthModal: (show: boolean) => void;
  setAuthMode: (mode: 'login' | 'register') => void;
  logout: () => void;
  
  // Selectors
  getMyPlayer: () => PlayerData | null;
}

export const useGameStore = create<GameStore>((set, get) => ({
  // Initial state
  currentUser: null,
  isLoggedIn: false,
  authError: null,
  
  isPlaying: false,
  myId: null,
  gameState: {
    players: {},
    foods: [],
    bullets: [],
    magicOrbs: [],
  },
  
  skin: {
    h: SNAKE_COLORS[0].h,
    b: SNAKE_COLORS[0].b,
    faceId: 0,
  },
  coins: 0,
  
  showMenu: true,
  showAuthModal: false,
  authMode: 'login',
  
  // Actions
  setUser: (user) => set({ 
    currentUser: user, 
    isLoggedIn: !!user,
    authError: null,
    skin: user ? {
      h: user.headColor,
      b: user.bodyColor,
      faceId: user.faceId,
    } : get().skin,
  }),
  
  setAuthError: (error) => set({ authError: error }),
  
  setSkin: (skinUpdate) => set((state) => ({
    skin: { ...state.skin, ...skinUpdate },
  })),
  
  setPlaying: (playing) => set({ 
    isPlaying: playing, 
    showMenu: !playing,
  }),
  
  setMyId: (id) => set({ myId: id }),
  
  setGameState: (state) => set({ gameState: state }),
  
  setShowMenu: (show) => set({ showMenu: show }),
  
  setShowAuthModal: (show) => set({ showAuthModal: show }),
  
  setAuthMode: (mode) => set({ authMode: mode }),
  
  logout: () => set({
    currentUser: null,
    isLoggedIn: false,
    authError: null,
    skin: {
      h: SNAKE_COLORS[0].h,
      b: SNAKE_COLORS[0].b,
      faceId: 0,
    },
  }),
  
  // Selectors
  getMyPlayer: () => {
    const { myId, gameState } = get();
    return myId ? gameState.players[myId] || null : null;
  },
}));
