import React, { useState, useRef, useEffect } from 'react';

const ITEM_HEIGHT = 44; // Slightly taller for easier tapping
const VISIBLE_COUNT = 3; 

const HOURS = Array.from({ length: 12 }, (_, i) => (i + 1).toString());
const MINUTES = Array.from({ length: 12 }, (_, i) => (i * 5).toString().padStart(2, '0'));
const AMPM = ['AM', 'PM'];

function ScrollColumn({ items, selectedIndex, onChange }) {
  const [offsetY, setOffsetY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startY = useRef(0);

  const handleStart = (clientY) => {
    setIsDragging(true);
    startY.current = clientY;
  };

  const handleMove = (clientY) => {
    if (!isDragging) return;
    // adding some resistance to the drag feels more physical
    setOffsetY((clientY - startY.current) * 0.8);
  };

  const handleEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const dragDelta = Math.round(offsetY / ITEM_HEIGHT);
    let newIndex = selectedIndex - dragDelta;
    newIndex = Math.max(0, Math.min(items.length - 1, newIndex));
    onChange(newIndex);
    setOffsetY(0);
  };

  return (
    <div 
      className="relative w-16 md:w-20 overflow-hidden select-none cursor-grab active:cursor-grabbing bg-offwhite/50"
      style={{ height: ITEM_HEIGHT * VISIBLE_COUNT }}
      onMouseDown={(e) => handleStart(e.clientY)}
      onMouseMove={(e) => handleMove(e.clientY)}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onTouchStart={(e) => handleStart(e.touches[0].clientY)}
      onTouchMove={(e) => handleMove(e.touches[0].clientY)}
      onTouchEnd={handleEnd}
    >
      <div 
        className="absolute w-full"
        style={{ 
          transform: `translateY(${ITEM_HEIGHT * Math.floor(VISIBLE_COUNT / 2) - selectedIndex * ITEM_HEIGHT + (isDragging ? offsetY : 0)}px)`,
          transition: isDragging ? 'none' : 'transform 250ms cubic-bezier(0.2, 0.8, 0.2, 1)'
        }}
      >
        {items.map((item, idx) => {
          let scale = "scale-75 opacity-40";
          let color = "text-[#6B6560]";
          
          if (idx === selectedIndex) {
            scale = "scale-110 opacity-100";
            color = "text-forest font-semibold";
          } else if (Math.abs(idx - selectedIndex) === 1) {
            scale = "scale-90 opacity-60";
          }

          return (
            <div 
              key={idx}
              className={`flex items-center justify-center font-display transition-all duration-200 ${color}`}
              style={{ height: ITEM_HEIGHT }}
            >
               <span className={`transition-all duration-250 ${scale} tracking-wider`}>{item}</span>
            </div>
          );
        })}
      </div>
      {/* Selection Highlight Overlay */}
      <div 
        className="absolute top-1/2 left-0 right-0 border-y-2 border-forest/20 pointer-events-none -translate-y-1/2" 
        style={{ height: ITEM_HEIGHT }} 
      />
    </div>
  );
}

export default function TimePicker({ value, onChange }) {
  // Parse initial value or set defaults
  const parsedHour = value ? value.split(':')[0] : '6';
  const parsedMin = value ? value.split(':')[1].split(' ')[0] : '30';
  const parsedAmPm = value ? value.split(' ')[1] : 'AM';

  const [hourIdx, setHourIdx] = useState(() => HOURS.indexOf(parsedHour) >= 0 ? HOURS.indexOf(parsedHour) : 5);
  const [minIdx, setMinIdx] = useState(() => MINUTES.indexOf(parsedMin) >= 0 ? MINUTES.indexOf(parsedMin) : 6);
  const [ampmIdx, setAmpmIdx] = useState(() => AMPM.indexOf(parsedAmPm) >= 0 ? AMPM.indexOf(parsedAmPm) : 0);

  // When individual drums change, compute new full string and send upwards
  useEffect(() => {
    const formattedTime = `${HOURS[hourIdx]}:${MINUTES[minIdx]} ${AMPM[ampmIdx]}`;
    if (formattedTime !== value) {
      onChange(formattedTime);
    }
  }, [hourIdx, minIdx, ampmIdx]);

  return (
    <div className="flex items-center gap-1 bg-white border border-[#6B6560]/20 shadow-inner rounded-sm p-2 w-max mx-auto md:mx-0">
      <ScrollColumn items={HOURS} selectedIndex={hourIdx} onChange={setHourIdx} />
      <span className="font-display text-2xl text-forest -mt-1">:</span>
      <ScrollColumn items={MINUTES} selectedIndex={minIdx} onChange={setMinIdx} />
      <span className="w-2" />
      <ScrollColumn items={AMPM} selectedIndex={ampmIdx} onChange={setAmpmIdx} />
    </div>
  );
}
