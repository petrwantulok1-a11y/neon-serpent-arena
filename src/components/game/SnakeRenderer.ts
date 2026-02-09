import { drawFace } from '@/lib/drawFace';
import { HEAD_SIZE_GAME, BODY_SIZE_GAME, PlayerData, SnakeSkin } from '@/lib/gameConstants';

export function drawSnake(
  ctx: CanvasRenderingContext2D,
  player: PlayerData,
  isMe: boolean,
  frames: number
): void {
  const { x, y, angle, segments, skin, speed, tongueTimer, isDisguised } = player;

  // Disguised mode - draw as small orb
  if (isDisguised) {
    ctx.save();
    ctx.translate(x, y);
    
    // Glow effect
    ctx.shadowColor = skin.h;
    ctx.shadowBlur = 10;
    
    ctx.fillStyle = skin.h;
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();
    
    if (isMe) {
      ctx.strokeStyle = "white";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    
    ctx.restore();
    return;
  }

  const isBoosting = speed > 4.5;
  const secondaryBoostColor = "rgba(255, 255, 255, 0.9)";

  // Draw body segments with glow
  if (segments && segments.length > 0) {
    ctx.save();
    ctx.shadowColor = skin.b;
    ctx.shadowBlur = isBoosting ? 15 : 8;
    
    for (let i = 0; i < segments.length; i++) {
      if (i % 3 === 0) {
        let colorToUse = skin.b;
        if (isBoosting && frames % 2 === 0) {
          colorToUse = secondaryBoostColor;
        }
        ctx.fillStyle = colorToUse;
        ctx.beginPath();
        ctx.arc(segments[i].x, segments[i].y, BODY_SIZE_GAME, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // Draw head with rotation
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  // Draw tongue if active
  if (tongueTimer > 0) {
    const progress = tongueTimer / 20;
    const tongueLen = 120 + Math.sin(progress * 0.5 * Math.PI) * 10;
    
    ctx.strokeStyle = "#ff3333";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    
    ctx.beginPath();
    ctx.moveTo(HEAD_SIZE_GAME - 5, 0);
    ctx.lineTo(HEAD_SIZE_GAME - 5 + tongueLen, 0);
    ctx.stroke();
    
    // Tongue fork
    const tipX = HEAD_SIZE_GAME - 5 + tongueLen;
    ctx.beginPath();
    ctx.moveTo(tipX, 0);
    ctx.lineTo(tipX + 8, -6);
    ctx.moveTo(tipX, 0);
    ctx.lineTo(tipX + 8, 6);
    ctx.stroke();
  }

  // Head with glow
  ctx.shadowColor = skin.h;
  ctx.shadowBlur = isBoosting ? 20 : 12;
  
  let headColor = skin.h;
  if (isBoosting && frames % 2 === 0) {
    headColor = "#ffaa00";
  }
  
  ctx.fillStyle = headColor;
  ctx.beginPath();
  ctx.arc(0, 0, HEAD_SIZE_GAME, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.shadowBlur = 0;

  // Draw face
  drawFace(ctx, skin.faceId);

  ctx.restore();

  // Draw player label
  ctx.font = "bold 14px Rajdhani";
  ctx.textAlign = "center";
  
  if (!isMe) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
    ctx.fillText(`Player ${player.id.substring(0, 4)}`, x, y - 45);
  }
}

export function drawPreviewSnake(
  ctx: CanvasRenderingContext2D,
  skin: SnakeSkin,
  frames: number,
  centerX: number,
  centerY: number
): void {
  ctx.save();
  ctx.translate(centerX + 30, centerY);
  
  // Body segments with wave animation
  ctx.shadowColor = skin.b;
  ctx.shadowBlur = 15;
  ctx.fillStyle = skin.b;
  
  for (let i = 7; i > 0; i--) {
    const waveY = Math.sin(i * 0.8 + frames * 0.05) * 6;
    const segX = -(i * 18);
    ctx.beginPath();
    ctx.arc(segX, waveY, 18, 0, Math.PI * 2);
    ctx.fill();
  }
  
  // Head with glow
  ctx.shadowColor = skin.h;
  ctx.shadowBlur = 20;
  ctx.fillStyle = skin.h;
  ctx.beginPath();
  ctx.arc(0, 0, 25, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.shadowBlur = 0;
  
  // Draw face
  ctx.save();
  ctx.scale(0.9, 0.9);
  drawFace(ctx, skin.faceId);
  ctx.restore();
  
  ctx.restore();
}
