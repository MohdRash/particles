'use client';

import { useState, useEffect } from 'react';

const PerformanceMonitor = () => {
  const [fps, setFps] = useState(0);
  const [memory, setMemory] = useState(0);

  useEffect(() => {
    let frameCount = 0;
    let lastFpsUpdateTime = performance.now();

    const animate = () => {
      frameCount++;
      const now = performance.now();
      const elapsed = now - lastFpsUpdateTime;

      if (elapsed > 1000) {
        setFps(Math.round((frameCount * 1000) / elapsed));
        frameCount = 0;
        lastFpsUpdateTime = now;
      }

      if (window.performance && (window.performance as any).memory) {
        const memoryInfo = (window.performance as any).memory;
        setMemory(Math.round(memoryInfo.usedJSHeapSize / 1024 / 1024));
      }

      requestAnimationFrame(animate);
    };

    const animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="fixed bottom-4 left-4 bg-gray-800 text-white p-2 rounded-md text-xs z-50">
      <div>FPS: {fps}</div>
      <div>Memory: {memory} MB</div>
    </div>
  );
};

export default PerformanceMonitor;