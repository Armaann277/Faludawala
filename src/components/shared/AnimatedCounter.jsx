import React from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useCounter } from '../../hooks/useCounter';

export default function AnimatedCounter({ end, duration = 1500, start = 0, suffix = '' }) {
  const [ref, isRevealed] = useScrollReveal(0.1, true);
  const count = useCounter(end, duration, start, isRevealed);

  return (
    <span ref={ref} className="animated-counter">
      {count}
      {suffix}
    </span>
  );
}
