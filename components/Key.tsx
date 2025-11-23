import React from 'react';
import { KeyDef } from '../types';

interface KeyProps {
  def: KeyDef;
  isPressed: boolean;
  wasPressed: boolean;
}

export const Key: React.FC<KeyProps> = ({ def, isPressed, wasPressed }) => {
  // Base Width Calculation: 1 unit ~ 2.8rem on desktop
  const baseWidth = `${def.width || 1} * 2.8rem`;
  
  // Calculate pixel adjustments
  let pixelAdjust = 0;
  
  // Numpad0 spans 2 cols + 1 gap (4px), so it needs to recover the 4px margin it swallowed.
  if (def.code === 'Numpad0') {
    pixelAdjust += 4;
  }
  
  // Apply any explicit pixel adjustments from layout (e.g. for alignment fixes)
  if (def.widthPxAdjustment) {
    pixelAdjust += def.widthPxAdjustment;
  }

  // Construct the final width style
  const styleWidth = pixelAdjust !== 0 
    ? `calc(${baseWidth} + ${pixelAdjust}px)`
    : `calc(${baseWidth})`;

  const widthStyle = {
    width: styleWidth, 
  };
  
  // Handle empty gaps/spacers
  if (def.code === 'GAP' || def.code.startsWith('EMPTY')) {
    return <div style={widthStyle} className="h-10 md:h-12 flex-shrink-0 mx-[2px]" />;
  }

  const isTall = def.code === 'NumpadAdd' || def.code === 'NumpadEnter';
  
  // Dynamic styling based on state
  let stateClasses = "bg-slate-800 border-b-4 border-slate-900 text-slate-400";
  let transformClass = "transform translate-y-0";
  
  if (isPressed) {
    // Active Press: Bright Cyan, Pressed down effect
    stateClasses = "bg-cyan-500 border-b-0 border-cyan-600 text-slate-900 shadow-glow-strong";
    transformClass = "transform translate-y-[4px]";
  } else if (wasPressed) {
    // History: Dim Cyan/Green, Regular height
    stateClasses = "bg-slate-700 border-b-4 border-cyan-900/50 text-cyan-400 shadow-[0_0_5px_rgba(34,211,238,0.2)]";
  }

  const commonClasses = `flex-shrink-0 mx-[2px] rounded-md flex items-center justify-center text-xs md:text-sm font-semibold transition-all duration-75 select-none ${stateClasses} ${transformClass}`;

  if (isTall) {
    // For tall keys, we render a relative placeholder, and an absolute key on top that spans 2 rows
    // gap-2 is 0.5rem. 
    return (
      <div style={widthStyle} className="h-10 md:h-12 flex-shrink-0 mx-[2px] relative group">
         {/* Placeholder to keep layout flow */}
         <div className="w-full h-full invisible" />
         
         {/* Actual tall button */}
         <div 
            className={`absolute top-0 left-0 w-full z-10 ${commonClasses.replace('mx-[2px]', '')}`}
            style={{ height: 'calc(200% + 0.5rem)' }}
            title={def.code}
         >
            {def.label}
            {isPressed && (
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-cyan-500 text-slate-900 text-[10px] px-1 rounded opacity-0 animate-ping">
                {def.code}
              </span>
            )}
         </div>
      </div>
    );
  }
  
  return (
    <div
      className={`${commonClasses} h-10 md:h-12 relative`}
      style={widthStyle}
      title={def.code}
    >
      {def.label}
      {isPressed && (
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-cyan-500 text-slate-900 text-[10px] px-1 rounded opacity-0 animate-ping">
          {def.code}
        </span>
      )}
    </div>
  );
};