import { useState, useEffect } from 'react';

/**
 * Tracks sections by selector and returns the active color hex and text contrast class
 * based on which element is in the middle viewport threshold.
 */
export function useScrollColorTheme(selector = '[data-flavor-color]', defaultColor = '#FBF4E8') {
  const [activeColor, setActiveColor] = useState(defaultColor);
  const [isDarkText, setIsDarkText] = useState(false);
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const sections = document.querySelectorAll(selector);
    if (!sections.length) return;

    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const color = entry.target.getAttribute('data-flavor-color');
          const darkAttr = entry.target.getAttribute('data-is-dark');
          const id = entry.target.getAttribute('data-flavor-id');
          if (color) {
            setActiveColor(color);
            setIsDarkText(darkAttr === 'true');
            if (id) setActiveId(id);
          }
        }
      });
    }, observerOptions);

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, [selector]);

  return { activeColor, isDarkText, activeId };
}
