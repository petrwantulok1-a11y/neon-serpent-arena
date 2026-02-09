/**
 * Offline/Demo game mode - allows playing without backend server
 */

import { 
  PlayerData, 
  Food, 
  Bullet,
  MagicOrb,
  GameState, 
  MAP_W, 
  MAP_H, 
  BASE_SPEED, 
  BOOST_MULTIPLIER,
  HEAD_SIZE_GAME,
  BULLET_SPEED,
  BULLET_LIFE,
  START_BALANCE,
  START_SCORE,
  START_AMMO,
  SnakeSkin,
  InputData,
} from './gameConstants';
import { useGameStore } from './gameStore';

let offlineGameInterval: number | null = null;
let offlinePlayer: PlayerData | null = null;
let offlineFoods: Food[] = [];
let offlineBullets: Bullet[] = [];
let offlineMagicOrbs: MagicOrb[] = [];
let foodIdCounter = 0;
let frames = 0;
let lastInput: InputData = {
  angle: 0,
  boost: false,
  shoot: false,
  lick: false,
  teleport: false,
  disguise: false,
};

function spawnFood(): Food {
  return {
    id: foodIdCounter++,
    x: 100 + Math.random() * (MAP_W - 200),
    y: 100 + Math.random() * (MAP_H - 200),
    r: 6 + Math.random() * 4,
    c: `hsl(${Math.random() * 360}, 80%, 60%)`,
  };
}

function spawnMagicOrb(): MagicOrb {
  return {
    x: 200 + Math.random() * (MAP_W - 400),
    y: 200 + Math.random() * (MAP_H - 400),
  };
}

function initOfflinePlayer(skin: SnakeSkin): PlayerData {
  const startX = MAP_W / 2;
  const startY = MAP_H / 2;
  
  const segments: { x: number; y: number }[] = [];
  for (let i = 0; i < 50; i++) {
    segments.push({ x: startX - i * 5, y: startY });
  }

  return {
    id: 'player_local',
    x: startX,
    y: startY,
    angle: 0,
    segments,
    length: 50,
    speed: BASE_SPEED,
    skin,
    balance: START_BALANCE,
    score: START_SCORE,
    ammo: START_AMMO,
    tongueTimer: 0,
    lastLickFrame: 0,
    lastTeleportFrame: 0,
    isPlaying: true,
    canDisguise: false,
    isDisguised: false,
    disguiseTimer: 0,
    collisionCooldown: 0,
  };
}

function updateOfflineGame() {
  if (!offlinePlayer) return;

  const store = useGameStore.getState();
  frames++;
  
  // Update angle from input
  offlinePlayer.angle = lastInput.angle;
  
  // Update speed based on boost
  if (lastInput.boost && offlinePlayer.ammo > 0) {
    offlinePlayer.speed = BASE_SPEED * BOOST_MULTIPLIER;
    offlinePlayer.ammo -= 0.5;
  } else {
    offlinePlayer.speed = BASE_SPEED;
  }

  // Move head
  offlinePlayer.x += Math.cos(offlinePlayer.angle) * offlinePlayer.speed;
  offlinePlayer.y += Math.sin(offlinePlayer.angle) * offlinePlayer.speed;

  // Wrap around map edges
  if (offlinePlayer.x < 0) offlinePlayer.x = MAP_W;
  if (offlinePlayer.x > MAP_W) offlinePlayer.x = 0;
  if (offlinePlayer.y < 0) offlinePlayer.y = MAP_H;
  if (offlinePlayer.y > MAP_H) offlinePlayer.y = 0;

  // Update segments (follow the head)
  offlinePlayer.segments.unshift({ x: offlinePlayer.x, y: offlinePlayer.y });
  while (offlinePlayer.segments.length > offlinePlayer.length * 3) {
    offlinePlayer.segments.pop();
  }

  // Shooting - create bullets (continuous while C is held)
  if (lastInput.shoot && offlinePlayer.score > 0) {
    // Limit fire rate - shoot every 5 frames
    if (frames % 5 === 0) {
      offlinePlayer.score -= 1;
      offlineBullets.push({
        x: offlinePlayer.x + Math.cos(offlinePlayer.angle) * 40,
        y: offlinePlayer.y + Math.sin(offlinePlayer.angle) * 40,
        vx: Math.cos(offlinePlayer.angle) * BULLET_SPEED,
        vy: Math.sin(offlinePlayer.angle) * BULLET_SPEED,
        ownerId: offlinePlayer.id,
        life: BULLET_LIFE,
      });
    }
  } else if (lastInput.shoot && offlinePlayer.balance > 0) {
    // Use balance if no score
    if (frames % 5 === 0) {
      offlinePlayer.balance -= 1;
      offlineBullets.push({
        x: offlinePlayer.x + Math.cos(offlinePlayer.angle) * 40,
        y: offlinePlayer.y + Math.sin(offlinePlayer.angle) * 40,
        vx: Math.cos(offlinePlayer.angle) * BULLET_SPEED,
        vy: Math.sin(offlinePlayer.angle) * BULLET_SPEED,
        ownerId: offlinePlayer.id,
        life: BULLET_LIFE,
      });
    }
  }

  // Update bullets
  for (let i = offlineBullets.length - 1; i >= 0; i--) {
    const b = offlineBullets[i];
    b.x += b.vx;
    b.y += b.vy;
    b.life--;
    
    // Remove if out of bounds or expired
    if (b.life <= 0 || b.x < 0 || b.x > MAP_W || b.y < 0 || b.y > MAP_H) {
      offlineBullets.splice(i, 1);
    }
  }

  // Check food collision
  for (let i = offlineFoods.length - 1; i >= 0; i--) {
    const food = offlineFoods[i];
    const dist = Math.hypot(offlinePlayer.x - food.x, offlinePlayer.y - food.y);
    if (dist < HEAD_SIZE_GAME + food.r) {
      // Eat food
      offlinePlayer.score += 1;
      offlinePlayer.length = Math.max(10, Math.floor((offlinePlayer.balance + offlinePlayer.score) / 2));
      offlineFoods.splice(i, 1);
      // Spawn new food
      offlineFoods.push(spawnFood());
    }
  }

  // Check magic orb collision (gives disguise ability)
  for (let i = offlineMagicOrbs.length - 1; i >= 0; i--) {
    const orb = offlineMagicOrbs[i];
    const dist = Math.hypot(offlinePlayer.x - orb.x, offlinePlayer.y - orb.y);
    if (dist < HEAD_SIZE_GAME + 15) {
      // Collect orb - enable disguise ability
      offlinePlayer.canDisguise = true;
      offlineMagicOrbs.splice(i, 1);
    }
  }

  // Disguise activation (V key)
  if (lastInput.disguise && offlinePlayer.canDisguise && !offlinePlayer.isDisguised) {
    offlinePlayer.canDisguise = false;
    offlinePlayer.isDisguised = true;
    offlinePlayer.disguiseTimer = 300; // 5 seconds at 60fps
  }

  // Update disguise timer
  if (offlinePlayer.isDisguised) {
    offlinePlayer.disguiseTimer--;
    if (offlinePlayer.disguiseTimer <= 0) {
      offlinePlayer.isDisguised = false;
    }
  }

  // Lick attack
  if (lastInput.lick && offlinePlayer.ammo >= 5) {
    offlinePlayer.tongueTimer = 20;
    offlinePlayer.ammo -= 5;
  }
  if (offlinePlayer.tongueTimer > 0) {
    offlinePlayer.tongueTimer--;
  }

  // Regenerate ammo slowly
  if (offlinePlayer.ammo < START_AMMO) {
    offlinePlayer.ammo += 0.1;
  }

  // Update game state in store
  const gameState: GameState = {
    players: { [offlinePlayer.id]: offlinePlayer },
    foods: offlineFoods,
    bullets: offlineBullets,
    magicOrbs: offlineMagicOrbs,
  };
  
  store.setGameState(gameState);
}

export function startOfflineGame(skin: SnakeSkin) {
  const store = useGameStore.getState();
  
  // Initialize player
  offlinePlayer = initOfflinePlayer(skin);
  store.setMyId(offlinePlayer.id);
  
  // Spawn initial foods
  offlineFoods = [];
  for (let i = 0; i < 100; i++) {
    offlineFoods.push(spawnFood());
  }

  // Spawn magic orbs (for disguise ability)
  offlineMagicOrbs = [];
  for (let i = 0; i < 5; i++) {
    offlineMagicOrbs.push(spawnMagicOrb());
  }

  // Reset bullets
  offlineBullets = [];
  frames = 0;

  // Start game loop (60 FPS)
  if (offlineGameInterval) {
    clearInterval(offlineGameInterval);
  }
  offlineGameInterval = window.setInterval(updateOfflineGame, 1000 / 60);
}

export function stopOfflineGame() {
  if (offlineGameInterval) {
    clearInterval(offlineGameInterval);
    offlineGameInterval = null;
  }
  offlinePlayer = null;
  offlineFoods = [];
  offlineBullets = [];
  offlineMagicOrbs = [];
}

export function setOfflineInput(input: InputData) {
  lastInput = input;
}

export function isOfflineMode(): boolean {
  return offlineGameInterval !== null;
}
