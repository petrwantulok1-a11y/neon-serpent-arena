// Game constants matching the backend
export const HEAD_SIZE_GAME = 28;
export const BODY_SIZE_GAME = 20;

export const MAP_W = 3000;
export const MAP_H = 3000;

export const BASE_SPEED = 4;
export const BOOST_MULTIPLIER = 1.6;

// Economy constants
export const START_BALANCE = 100;
export const START_SCORE = 0;
export const START_AMMO = 300;

export const WIN_THRESHOLD = 1000;

export const ACTION_COST_SCORE = 1;
export const ACTION_COST_BALANCE = 1;

export const HIT_SCORE_DAMAGE = 2;
export const HIT_BALANCE_REWARD = 2;

export const COLLISION_WIN_REWARD = 20;
export const COLLISION_LOSE_BALANCE = 80;

export const BULLET_SPEED = 15;
export const BULLET_LIFE = 80;

export const LICK_COST_AMMO = 5;
export const LICK_COOLDOWN = 45;

export const TELEPORT_COST_AMMO = 20;
export const TELEPORT_COOLDOWN = 90;

export const DISGUISE_DURATION = 300;

export const TONGUE_REACH = 140;
export const TONGUE_WIDTH_ANGLE = 0.5;

// Snake colors
export const SNAKE_COLORS = [
  { h: "#00d2ff", b: "#007bff", name: "Cyan" },
  { h: "#ff4d4d", b: "#cc0000", name: "Red" },
  { h: "#00e676", b: "#00a345", name: "Green" },
  { h: "#d500f9", b: "#aa00ff", name: "Purple" },
  { h: "#ffab40", b: "#ff6d00", name: "Orange" },
  { h: "#eeeeee", b: "#aaaaaa", name: "White" },
] as const;

// Face styles
export const FACE_STYLES = [
  { id: 0, name: "Derp" },
  { id: 1, name: "Love" },
  { id: 2, name: "Cool" },
  { id: 3, name: "Big Eyes" },
  { id: 4, name: "Angry" },
  { id: 5, name: "Sick" },
  { id: 6, name: "Pig" },
  { id: 7, name: "Bored" },
  { id: 8, name: "Googly" },
  { id: 9, name: "Shock" },
  { id: 10, name: "Evil" },
  { id: 11, name: "Clown" },
] as const;

// Upgrade types
export const UPGRADES = [
  { type: "speed", name: "Speed", icon: "⚡", basePrice: 100 },
  { type: "ammo", name: "Ammo", icon: "🔴", basePrice: 150 },
] as const;

export type SnakeSkin = {
  h: string;
  b: string;
  faceId: number;
};

export type PlayerData = {
  id: string;
  x: number;
  y: number;
  angle: number;
  segments: { x: number; y: number }[];
  length: number;
  speed: number;
  skin: SnakeSkin;
  balance: number;
  score: number;
  ammo: number;
  tongueTimer: number;
  lastLickFrame: number;
  lastTeleportFrame: number;
  isPlaying: boolean;
  isBot?: boolean;
  canDisguise: boolean;
  isDisguised: boolean;
  disguiseTimer: number;
  collisionCooldown: number;
};

export type Food = {
  id: number;
  x: number;
  y: number;
  r: number;
  c: string;
};

export type Bullet = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ownerId: string;
  life: number;
};

export type MagicOrb = {
  x: number;
  y: number;
};

export type GameState = {
  players: Record<string, PlayerData>;
  foods: Food[];
  bullets: Bullet[];
  magicOrbs: MagicOrb[];
};

export type InputData = {
  angle: number;
  boost: boolean;
  shoot: boolean;
  lick: boolean;
  teleport: boolean;
  disguise: boolean;
};

export type EffectData = {
  type: "hit" | "lick" | "crash" | "powerup" | "morph";
  x: number;
  y: number;
};

export type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
};
