"use client";

import { useEffect, useRef } from "react";

interface TimerProps {
  timeLimitMs: number;
  onTimeout: () => void;
}

/**
 * Render with `key={questionId}` from the parent so the component remounts
 * (and the countdown restarts) on every new question. The visual bar is a
 * CSS animation, but the timeout itself is driven by a real JS timer so it
 * fires reliably regardless of dropped animation frames.
 */
export default function Timer({ timeLimitMs, onTimeout }: TimerProps) {
  const onTimeoutRef = useRef(onTimeout);

  useEffect(() => {
    onTimeoutRef.current = onTimeout;
  }, [onTimeout]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onTimeoutRef.current();
    }, timeLimitMs);
    return () => clearTimeout(timeoutId);
  }, [timeLimitMs]);

  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
      <div
        className="h-full origin-left rounded-full bg-accent animate-timer-shrink"
        style={{ animationDuration: `${timeLimitMs}ms` }}
      />
    </div>
  );
}
