'use client';

import React, { useEffect, useState, useRef } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
  delay?: number;
}

const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+~|}{[]></-=';

export function ScrambleText({ text, className = '', delay = 0 }: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    
    let timeout: NodeJS.Timeout;
    
    const startAnimation = () => {
      setIsAnimating(true);
      let iteration = 0;
      const interval = setInterval(() => {
        setDisplayText((prev) =>
          text
            .split('')
            .map((char, index) => {
              if (index < iteration) {
                return text[index];
              }
              if (char === ' ') return ' ';
              return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
            })
            .join('')
        );

        if (iteration >= text.length) {
          clearInterval(interval);
          setIsAnimating(false);
        }

        iteration += 1 / 3; // Controls speed of lock-in
      }, 30);
    };

    timeout = setTimeout(startAnimation, delay);
    initialized.current = true;

    return () => {
      clearTimeout(timeout);
    };
  }, [text, delay]);

  return (
    <span className={`${className} font-mono uppercase tracking-widest`}>
      {displayText || ' '.repeat(text.length)}
    </span>
  );
}
