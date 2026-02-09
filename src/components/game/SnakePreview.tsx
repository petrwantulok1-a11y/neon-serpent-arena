import React, { useEffect, useRef, useState } from 'react';
import { drawPreviewSnake } from './SnakeRenderer';
import { SnakeSkin } from '@/lib/gameConstants';

interface SnakePreviewProps {
  skin: SnakeSkin;
  className?: string;
}

export const SnakePreview: React.FC<SnakePreviewProps> = ({ skin, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      frameRef.current++;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw radial gradient background
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width / 2
      );
      gradient.addColorStop(0, 'rgba(30, 30, 40, 0.3)');
      gradient.addColorStop(1, 'rgba(10, 10, 15, 0.5)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      drawPreviewSnake(ctx, skin, frameRef.current, canvas.width / 2, canvas.height / 2);
      
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [skin]);

  return (
    <canvas
      ref={canvasRef}
      width={420}
      height={260}
      className={`rounded-2xl ${className}`}
    />
  );
};
