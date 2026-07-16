import { useState, useEffect } from 'react';

export function useCounter(end, duration = 1500, start = 0, trigger = true) {
  const [count, setCount] = useState(start);

  useEffect(() => {
    if (!trigger) return;

    let startTime = null;
    const endVal = parseInt(end, 10);
    if (isNaN(endVal)) return;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const progressRatio = Math.min(progress / duration, 1);
      
      // Ease out quad formula
      const easeProgress = progressRatio * (2 - progressRatio);
      
      setCount(Math.floor(easeProgress * (endVal - start) + start));

      if (progress < duration) {
        requestAnimationFrame(animate);
      } else {
        setCount(endVal);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration, start, trigger]);

  return count;
}
