"use client";

import { useEffect, useState, useRef } from "react";
import { Activity, Clock, Zap } from "lucide-react";

interface PerformanceMonitorProps {
  renderCount?: number;
  metricLabel?: string;
  metricValue?: string | number;
}

export function PerformanceMonitor({
  renderCount,
  metricLabel = "Load Time",
  metricValue
}: PerformanceMonitorProps) {
  const [mounted, setMounted] = useState(false);
  const [fps, setFps] = useState(0);
  const frameCount = useRef(0);
  const lastTime = useRef(performance.now());

  useEffect(() => {
    setMounted(true);

    // Simple FPS counter
    const loop = () => {
      const now = performance.now();
      frameCount.current++;

      if (now - lastTime.current >= 1000) {
        setFps(Math.round((frameCount.current * 1000) / (now - lastTime.current)));
        frameCount.current = 0;
        lastTime.current = now;
      }

      requestAnimationFrame(loop);
    };

    const frameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameId);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute top-4 right-4 z-50 flex gap-2">
      <div className="bg-black/80 backdrop-blur border border-neutral-800 text-xs font-mono px-3 py-1.5 rounded-full flex items-center gap-2 text-rose-400 shadow-lg">
        <Activity size={12} />
        <span>FPS: {fps}</span>
      </div>

      {renderCount !== undefined && (
        <div className="bg-black/80 backdrop-blur border border-neutral-800 text-xs font-mono px-3 py-1.5 rounded-full flex items-center gap-2 text-orange-400 shadow-lg animate-pulse-short">
          <Zap size={12} />
          <span>Renders: {renderCount}</span>
        </div>
      )}

      {metricValue && (
        <div className="bg-black/80 backdrop-blur border border-neutral-800 text-xs font-mono px-3 py-1.5 rounded-full flex items-center gap-2 text-emerald-400 shadow-lg">
          <Clock size={12} />
          <span>{metricLabel}: {metricValue}</span>
        </div>
      )}
    </div>
  );
}
