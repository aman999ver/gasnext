'use client';

import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';

// Lazy load heavy animations
const LazyAnimatePresence = lazy(() => 
  import('framer-motion').then(mod => ({ default: mod.AnimatePresence }))
);

export function LazyAnimatePresenceWrapper({ children, ...props }) {
  return (
    <Suspense fallback={<div>{children}</div>}>
      <LazyAnimatePresence {...props}>
        {children}
      </LazyAnimatePresence>
    </Suspense>
  );
}

export default LazyAnimatePresenceWrapper;
