'use client';

import { useEffect, useState } from 'react';

export default function BlurText({
  text,
  className = '',
  delay = 80,
  style,
}) {
  const [visible, setVisible] = useState(false);
  const words = text.split(' ');

  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <span className={className} style={style}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          style={{
            display: 'inline-block',
            marginRight: idx < words.length - 1 ? '0.28em' : 0,
            opacity: visible ? 1 : 0,
            filter: visible ? 'blur(0px)' : 'blur(10px)',
            transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
            transition: `opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${idx * delay}ms, filter 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${idx * delay}ms, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${idx * delay}ms`,
            willChange: 'opacity, filter, transform',
          }}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
