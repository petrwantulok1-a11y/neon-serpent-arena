import React from 'react';
import { SNAKE_COLORS } from '@/lib/gameConstants';
import { cn } from '@/lib/utils';

interface ColorSelectorProps {
  type: 'head' | 'body';
  selectedColor: string;
  onSelect: (color: string) => void;
  label: string;
}

export const ColorSelector: React.FC<ColorSelectorProps> = ({
  type,
  selectedColor,
  onSelect,
  label,
}) => {
  return (
    <div className="space-y-2">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <div className="flex gap-2 flex-wrap">
        {SNAKE_COLORS.map((colorSet, index) => {
          const color = type === 'head' ? colorSet.h : colorSet.b;
          const isActive = selectedColor === color;
          
          return (
            <button
              key={index}
              onClick={() => onSelect(color)}
              className={cn(
                "w-8 h-8 rounded-full border-2 transition-all duration-200",
                "hover:scale-110",
                isActive 
                  ? "border-white scale-115 shadow-lg" 
                  : "border-border/50"
              )}
              style={{ 
                backgroundColor: color,
                boxShadow: isActive ? `0 0 15px ${color}` : undefined,
              }}
              title={colorSet.name}
            />
          );
        })}
      </div>
    </div>
  );
};
