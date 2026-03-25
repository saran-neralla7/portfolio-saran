// ───────────────────────────────────────────────────────
// Visitor Counter — "X developers have visited"
// ───────────────────────────────────────────────────────

'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye } from 'lucide-react';

export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Track visit and get count
    const trackVisit = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'}/analytics/visit`,
          { method: 'POST' }
        );
        if (res.ok) {
          const data = await res.json();
          setCount(data.visitorCount);
        }
      } catch {
        // Ignore if backend is offline
      }
    };

    // Only track once per session
    if (!sessionStorage.getItem('visited')) {
      trackVisit();
      sessionStorage.setItem('visited', 'true');
    } else {
      // Just get count without incrementing
      fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'}/analytics/visitors`)
        .then((res) => res.json())
        .then((data) => setCount(data.visitorCount))
        .catch(() => {});
    }

    // Show after a delay
    const timer = setTimeout(() => setIsVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (count === null) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-6 left-6 z-40 flex items-center gap-2 px-4 py-2.5 rounded-full
                     bg-bg-tertiary/80 backdrop-blur-md border border-border text-text-muted text-xs font-medium"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.4 }}
        >
          <Eye className="w-3.5 h-3.5 text-accent" />
          <span>{count.toLocaleString()} developers visited</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
