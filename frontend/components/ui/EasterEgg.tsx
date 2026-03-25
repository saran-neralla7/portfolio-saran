// ───────────────────────────────────────────────────────
// Easter Egg — "hire me" confetti trigger
// ───────────────────────────────────────────────────────

'use client';

import { useEffect, useCallback } from 'react';

export default function EasterEgg() {
  const triggerConfetti = useCallback(async () => {
    try {
      const confetti = (await import('canvas-confetti')).default;
      // Fire from both sides
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { x: 0.2, y: 0.6 },
        colors: ['#0071e3', '#64b5f6', '#f5f5f7', '#ffffff'],
      });
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { x: 0.8, y: 0.6 },
        colors: ['#0071e3', '#64b5f6', '#f5f5f7', '#ffffff'],
      });
    } catch (e) {
      // Silently fail if confetti fails to load
    }
  }, []);

  useEffect(() => {
    let buffer = '';

    const handleKeyPress = (e: KeyboardEvent) => {
      // Ignore when focused on input fields
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;

      buffer += e.key.toLowerCase();

      // Keep only last 7 characters
      if (buffer.length > 10) {
        buffer = buffer.slice(-10);
      }

      // Check for "hire me" or "hireme"
      if (buffer.includes('hire me') || buffer.includes('hireme')) {
        triggerConfetti();
        buffer = '';
      }
    };

    window.addEventListener('keypress', handleKeyPress);
    return () => window.removeEventListener('keypress', handleKeyPress);
  }, [triggerConfetti]);

  return null; // No visual component — just a listener
}
