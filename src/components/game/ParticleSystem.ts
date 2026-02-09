import { Particle } from '@/lib/gameConstants';

let particles: Particle[] = [];

export function spawnParticles(x: number, y: number, color: string, count = 10): void {
  for (let i = 0; i < count; i++) {
    particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.5) * 10,
      life: 1.0,
      color,
    });
  }
}

export function updateParticles(): void {
  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.life -= 0.05;
    if (pt.life <= 0) {
      particles.splice(i, 1);
    }
  }
}

export function drawParticles(ctx: CanvasRenderingContext2D): void {
  particles.forEach((pt) => {
    ctx.globalAlpha = pt.life;
    ctx.fillStyle = pt.color;
    ctx.fillRect(pt.x - 3, pt.y - 3, 6, 6);
  });
  ctx.globalAlpha = 1.0;
}

export function clearParticles(): void {
  particles = [];
}

export function getParticles(): Particle[] {
  return particles;
}
