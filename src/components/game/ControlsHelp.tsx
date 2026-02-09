import React from 'react';

export const ControlsHelp: React.FC = () => {
  const controls = [
    { key: 'Mouse', action: 'Move / Aim' },
    { key: 'Click', action: 'Boost' },
    { key: 'Space', action: 'Lick Attack' },
    { key: 'C', action: 'Shoot' },
    { key: 'V', action: 'Disguise' },
  ];

  return (
    <div className="flex items-center justify-center gap-6 text-sm">
      {controls.map((ctrl, index) => (
        <div key={ctrl.key} className="flex items-center gap-2">
          <kbd className="px-2 py-1 bg-secondary rounded text-xs font-orbitron font-bold text-primary border border-border">
            {ctrl.key}
          </kbd>
          <span className="text-muted-foreground">{ctrl.action}</span>
          {index < controls.length - 1 && (
            <span className="text-border ml-4">•</span>
          )}
        </div>
      ))}
    </div>
  );
};
