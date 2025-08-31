import React, { useEffect, useRef } from 'react';

const WaveformVisualizer = ({ audioLevel, isRecording }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const barsRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const barCount = 64;
    const barWidth = canvas.width / barCount;

    // Initialize bars
    if (barsRef.current.length === 0) {
      barsRef.current = new Array(barCount).fill(0).map(() => Math.random() * 0.1);
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update bars
      barsRef.current = barsRef.current.map((height, index) => {
        if (isRecording) {
          // Simulate audio data with some randomness
          const targetHeight = audioLevel * (0.5 + Math.random() * 0.5) * canvas.height;
          return height + (targetHeight - height) * 0.1;
        } else {
          // Slowly decay to baseline
          return height * 0.95;
        }
      });

      // Draw bars
      barsRef.current.forEach((height, index) => {
        const x = index * barWidth;
        const barHeight = Math.max(2, height);
        
        // Create gradient
        const gradient = ctx.createLinearGradient(0, canvas.height, 0, canvas.height - barHeight);
        gradient.addColorStop(0, 'hsl(170, 70%, 50%)');
        gradient.addColorStop(0.5, 'hsl(220, 70%, 50%)');
        gradient.addColorStop(1, 'hsl(260, 70%, 50%)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, canvas.height - barHeight, barWidth - 2, barHeight);
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [audioLevel, isRecording]);

  return (
    <div className="bg-bg/50 rounded-lg p-md">
      <canvas
        ref={canvasRef}
        width={800}
        height={120}
        className="w-full h-24 rounded-md"
        style={{ imageRendering: 'crisp-edges' }}
      />
    </div>
  );
};

export default WaveformVisualizer;