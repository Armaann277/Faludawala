import React from 'react';

export default function ScrollColorSection({ 
  colorHex, 
  isDark = false, 
  className = '', 
  children,
  flavorId,
  ...props 
}) {
  return (
    <section 
      data-flavor-color={colorHex}
      data-is-dark={isDark ? 'true' : 'false'}
      data-flavor-id={flavorId}
      className={`scroll-color-section ${className}`}
      style={{ minHeight: '100vh', width: '100%', position: 'relative' }}
      {...props}
    >
      {children}
    </section>
  );
}
