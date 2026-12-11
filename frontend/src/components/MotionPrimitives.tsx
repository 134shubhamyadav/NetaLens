'use client';

import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Smooth, dignified institutional entrance animation.
 * Uses compositor-only opacity + translateY and never hides content permanently
 * if IntersectionObserver is unavailable or reduced motion is enabled.
 */
function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window === 'undefined' ||
      prefersReducedMotion() ||
      typeof window.IntersectionObserver !== 'function'
    ) {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    // Never hide elements already near or inside the viewport
    if (rect.top < window.innerHeight + 120) {
      setVisible(true);
      return;
    }

    setVisible(false);
    const safetyTimer = window.setTimeout(() => setVisible(true), 450);

    const observer = new window.IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisible(true);
            window.clearTimeout(safetyTimer);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '120px 0px 120px 0px' }
    );

    observer.observe(el);
    return () => {
      window.clearTimeout(safetyTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: visible ? `${delayMs}ms` : '0ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
      }}
      className={`transition-[opacity,transform] duration-300 will-change-[opacity,transform] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

/**
 * Smooth Indian-numbering-format counter (en-IN: Lakhs & Crores)
 * triggered once when visible in viewport.
 */
export function AnimatedCounter({
  value,
  suffix = '',
  durationMs = 700,
  className = ''
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [displayValue, setDisplayValue] = useState<number>(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      hasAnimated.current ||
      typeof window === 'undefined' ||
      prefersReducedMotion() ||
      typeof window.IntersectionObserver !== 'function'
    ) {
      setDisplayValue(value);
      return;
    }

    const observer = new window.IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const start = performance.now();
            const startVal = Math.floor(value * 0.72);

            const tick = (now: number) => {
              const progress = Math.min(1, (now - start) / durationMs);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.round(startVal + (value - startVal) * eased);
              setDisplayValue(current);
              if (progress < 1) {
                requestAnimationFrame(tick);
              } else {
                setDisplayValue(value);
              }
            };

            requestAnimationFrame(tick);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, durationMs]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {displayValue.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

/**
 * Subtle 2px Ashoka Navy scroll reading indicator attached beneath the sticky header.
 */
export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setProgress(0);
      } else {
        setProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="h-[2px] w-full bg-transparent overflow-hidden pointer-events-none"
    >
      <div
        className="h-full w-full bg-[var(--gov-navy)] origin-left transition-transform duration-100 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

/**
 * Dignified 24-Spoke Ashoka Wheel Emblem for official Indian civic identity.
 */
export function AshokaWheelEmblem({
  size = 24,
  className = ''
}: {
  size?: number;
  className?: string;
}) {
  const spokes = Array.from({ length: 24 }, (_, idx) => idx * 15);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="24" cy="24" r="4.2" fill="currentColor" />
      {spokes.map(angle => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 24 + Math.cos(rad) * 4.5;
        const y1 = 24 + Math.sin(rad) * 4.5;
        const x2 = 24 + Math.cos(rad) * 20;
        const y2 = 24 + Math.sin(rad) * 20;
        return (
          <line
            key={angle}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

interface AnimatedTransitionPanelProps {
  transitionKey: string;
  variant?: 'ward' | 'district';
  className?: string;
  children: React.ReactNode;
}

/**
 * Orchestrates smooth compositor-only exit and enter transitions whenever
 * `transitionKey` changes (e.g., switching between states, districts, or ward lists).
 * Honors `prefers-reduced-motion: reduce` automatically.
 */
export function AnimatedTransitionPanel({
  transitionKey,
  variant = 'ward',
  className = '',
  children
}: AnimatedTransitionPanelProps) {
  const [phase, setPhase] = useState<'entered' | 'exiting' | 'entering'>('entered');
  const [displayKey, setDisplayKey] = useState(transitionKey);
  const committedKeyRef = useRef(transitionKey);
  const lastLiveChildrenRef = useRef<React.ReactNode>(children);
  const exitSnapshotRef = useRef<React.ReactNode>(children);
  const exitTimerRef = useRef<number | null>(null);
  const enterTimerRef = useRef<number | null>(null);

  // Keep snapshot of the last live children while NOT exiting so exit plays cleanly
  if (phase !== 'exiting' && transitionKey === committedKeyRef.current) {
    lastLiveChildrenRef.current = children;
  }

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      if (enterTimerRef.current !== null) {
        window.clearTimeout(enterTimerRef.current);
        enterTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (transitionKey === committedKeyRef.current) {
      return;
    }

    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (enterTimerRef.current !== null) {
      window.clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }

    if (prefersReducedMotion()) {
      committedKeyRef.current = transitionKey;
      setDisplayKey(transitionKey);
      setPhase('entered');
      return;
    }

    // Freeze the outgoing content only during the brief exit phase
    exitSnapshotRef.current = lastLiveChildrenRef.current;
    setPhase('exiting');

    const exitDuration = variant === 'district' ? 135 : 140;
    exitTimerRef.current = window.setTimeout(() => {
      exitTimerRef.current = null;
      committedKeyRef.current = transitionKey;
      setDisplayKey(transitionKey);
      setPhase('entering');

      enterTimerRef.current = window.setTimeout(() => {
        enterTimerRef.current = null;
        setPhase('entered');
      }, 260);
    }, exitDuration);
  }, [transitionKey, variant]);

  const animClass =
    phase === 'exiting'
      ? variant === 'district'
        ? 'animate-gov-district-exit'
        : 'animate-gov-ward-exit'
      : phase === 'entering'
        ? variant === 'district'
          ? 'animate-gov-district-enter'
          : 'animate-gov-ward-enter'
        : '';

  return (
    <div
      data-transition-phase={phase}
      data-transition-key={displayKey}
      className={`will-change-[opacity,transform] ${animClass} ${className}`}
    >
      {phase === 'exiting' ? exitSnapshotRef.current : children}
    </div>
  );
}

