import React, { useEffect, useRef, useState, useCallback } from 'react';
import { drawFace } from '@/lib/drawFace';
import { FACE_STYLES, SnakeSkin } from '@/lib/gameConstants';
import { cn } from '@/lib/utils';

interface FaceSelectorProps {
  skin: SnakeSkin;
  onSelect: (faceId: number) => void;
}

interface FaceButtonProps {
  faceId: number;
  headColor: string;
  isActive: boolean;
  onClick: () => void;
}

const FaceButton: React.FC<FaceButtonProps> = ({ faceId, headColor, isActive, onClick }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.translate(25, 25);
    ctx.scale(1.1, 1.1);
    
    // Draw head
    ctx.shadowColor = headColor;
    ctx.shadowBlur = 8;
    ctx.fillStyle = headColor;
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.shadowBlur = 0;
    drawFace(ctx, faceId);
    
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }, [faceId, headColor]);

  return (
    <button
      onClick={onClick}
      className={cn(
        "aspect-square rounded-xl border-2 transition-all duration-200 flex items-center justify-center p-1",
        "bg-secondary/50 hover:bg-secondary hover:border-muted-foreground hover:-translate-y-0.5",
        isActive && "border-primary bg-secondary glow-cyan"
      )}
    >
      <canvas ref={canvasRef} width={50} height={50} className="w-11 h-11" />
    </button>
  );
};

export const FaceSelector: React.FC<FaceSelectorProps> = ({ skin, onSelect }) => {
  return (
    <div className="grid grid-cols-4 gap-2">
      {FACE_STYLES.map((face) => (
        <FaceButton
          key={face.id}
          faceId={face.id}
          headColor={skin.h}
          isActive={skin.faceId === face.id}
          onClick={() => onSelect(face.id)}
        />
      ))}
    </div>
  );
};
