/**
 * Complete face drawing logic - 12 unique face styles
 * This is the CORE visual identity of the snakes - DO NOT MODIFY
 */

export function drawFace(ctx: CanvasRenderingContext2D, faceId: number): void {
  ctx.save();
  
  const eyeX = 7;
  const eyeY = 7;
  const whiteR = 7;
  const pupilR = 2.5;

  ctx.fillStyle = "black";
  ctx.strokeStyle = "black";
  ctx.lineWidth = 2;

  switch (faceId) {
    case 0: // Derp
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.arc(eyeX, -eyeY, whiteR, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, whiteR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "black";
      ctx.beginPath();
      ctx.arc(eyeX - 2, -eyeY + 1, pupilR, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX - 2, eyeY - 1, pupilR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ff5555";
      ctx.beginPath();
      ctx.ellipse(eyeX + 5, 0, 4, 6, Math.PI / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;

    case 1: // Love
      ctx.fillStyle = "#FF1493";
      [-eyeY, eyeY].forEach((y) => {
        ctx.save();
        ctx.translate(eyeX, y);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(0, -5, -7, -5, -7, 0);
        ctx.bezierCurveTo(-7, 5, 0, 10, 0, 10);
        ctx.bezierCurveTo(0, 10, 7, 5, 7, 0);
        ctx.bezierCurveTo(7, -5, 0, -5, 0, 0);
        ctx.fill();
        ctx.restore();
      });
      ctx.beginPath();
      ctx.arc(eyeX - 2, 0, 3, 0, Math.PI);
      ctx.stroke();
      break;

    case 2: // Cool (Sunglasses)
      ctx.fillStyle = "#111";
      ctx.fillRect(eyeX - 2, -eyeY - 4, 12, 8);
      ctx.fillRect(eyeX - 2, eyeY - 4, 12, 8);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(eyeX - 2, 0);
      ctx.lineTo(eyeX - 6, 0);
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(eyeX - 4, 5);
      ctx.lineTo(eyeX + 4, 3);
      ctx.stroke();
      break;

    case 3: // Big Eyes
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.arc(eyeX - 2, -eyeY - 2, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX - 2, eyeY + 2, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "black";
      ctx.beginPath();
      ctx.arc(eyeX - 2, -eyeY - 2, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX - 2, eyeY + 2, 2, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 4: // Angry
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.arc(eyeX, -eyeY, whiteR, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, whiteR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "black";
      ctx.beginPath();
      ctx.arc(eyeX + 3, -eyeY, pupilR, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX + 3, eyeY, pupilR, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(eyeX + 6, -eyeY - 8);
      ctx.lineTo(eyeX - 4, -eyeY - 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(eyeX + 6, eyeY + 8);
      ctx.lineTo(eyeX - 4, eyeY + 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(eyeX - 5, 0, 6, Math.PI * 0.2, Math.PI * 1.8, true);
      ctx.stroke();
      break;

    case 5: // Sick
      ctx.fillStyle = "#c0e0c0";
      ctx.beginPath();
      ctx.arc(eyeX, -eyeY, whiteR, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, whiteR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#556655";
      ctx.beginPath();
      ctx.arc(eyeX + 2, -eyeY, pupilR, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX + 2, eyeY, pupilR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(0,0,0,0.3)";
      ctx.fillRect(eyeX - 7, -eyeY - 7, 14, 5);
      ctx.fillRect(eyeX - 7, eyeY + 2, 14, 5);
      ctx.beginPath();
      ctx.moveTo(eyeX, -3);
      ctx.quadraticCurveTo(eyeX + 3, 0, eyeX, 3);
      ctx.stroke();
      break;

    case 6: // Pig
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.arc(eyeX - 3, -eyeY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX - 3, eyeY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "black";
      ctx.beginPath();
      ctx.arc(eyeX - 1, -eyeY, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX - 1, eyeY, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffaaaa";
      ctx.strokeStyle = "#cc6666";
      ctx.beginPath();
      ctx.ellipse(eyeX + 10, 0, 7, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#cc4444";
      ctx.beginPath();
      ctx.arc(eyeX + 12, -3, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX + 12, 3, 2.5, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 7: // Bored
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.arc(eyeX, -eyeY, whiteR, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, whiteR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "black";
      ctx.beginPath();
      ctx.arc(eyeX + 2, -eyeY, pupilR, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX + 2, eyeY, pupilR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#333";
      ctx.fillRect(eyeX - 7, -eyeY - 8, 14, 6);
      ctx.fillRect(eyeX - 7, eyeY + 2, 14, 6);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(eyeX, -4);
      ctx.lineTo(eyeX, 4);
      ctx.stroke();
      break;

    case 8: // Googly
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.arc(eyeX, -eyeY - 3, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX, eyeY + 3, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "black";
      ctx.beginPath();
      ctx.arc(eyeX + 4, -eyeY - 5, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX + 2, eyeY + 3, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX - 2, 0, 5, 0.5, Math.PI - 0.5);
      ctx.stroke();
      break;

    case 9: // Shock
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.arc(eyeX, -eyeY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "black";
      ctx.beginPath();
      ctx.arc(eyeX, -eyeY, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(eyeX + 8, 0, 5, 0, Math.PI * 2);
      ctx.stroke();
      break;

    case 10: // Evil
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.moveTo(eyeX - 6, -eyeY + 2);
      ctx.lineTo(eyeX + 6, -eyeY - 6);
      ctx.lineTo(eyeX + 6, -eyeY + 4);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(eyeX - 6, eyeY - 2);
      ctx.lineTo(eyeX + 6, eyeY + 6);
      ctx.lineTo(eyeX + 6, eyeY - 4);
      ctx.fill();
      ctx.fillStyle = "black";
      ctx.beginPath();
      ctx.arc(eyeX + 3, -eyeY - 1, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX + 3, eyeY + 1, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX, 0, 7, 0.5, Math.PI - 0.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(eyeX + 5, -4);
      ctx.lineTo(eyeX + 7, -2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(eyeX + 5, 4);
      ctx.lineTo(eyeX + 7, 2);
      ctx.stroke();
      break;

    case 11: // Clown
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.arc(eyeX, -eyeY, whiteR, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, whiteR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "black";
      ctx.beginPath();
      ctx.arc(eyeX + 2, -eyeY, pupilR, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX + 2, eyeY, pupilR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "red";
      ctx.beginPath();
      ctx.arc(eyeX + 10, 0, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "red";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(eyeX + 2, 0, 9, 0.8, Math.PI - 0.8);
      ctx.stroke();
      break;

    default:
      // Default simple eyes
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.arc(eyeX, -eyeY, whiteR, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, whiteR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "black";
      ctx.beginPath();
      ctx.arc(eyeX, -eyeY, pupilR, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, pupilR, 0, Math.PI * 2);
      ctx.fill();
  }

  ctx.restore();
}
