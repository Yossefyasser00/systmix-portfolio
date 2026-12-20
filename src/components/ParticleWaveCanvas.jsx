import React, { useEffect, useRef } from 'react';

export function ParticleWaveCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = 0;
    let time = 0;
    let mouseX = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.45;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const cols = 92;
    const rows = 26;

    const render = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;

      ctx.clearRect(0, 0, w, h);

      // Subtle atmospheric ridge glow contained cleanly within the lower particle field
      const grad = ctx.createRadialGradient(w * 0.52, h * 0.68, 12, w * 0.52, h * 0.68, h * 0.55);
      grad.addColorStop(0, 'rgba(20, 125, 255, 0.24)');
      grad.addColorStop(0.55, 'rgba(10, 56, 130, 0.08)');
      grad.addColorStop(1, 'rgba(2, 4, 10, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      time += 0.016;

      for (let r = 0; r < rows; r++) {
        const depth = r / (rows - 1); // 0 = far, 1 = near
        const perspective = 0.45 + depth * 0.72;
        const baseY = h * (0.28 + depth * 0.7);

        for (let c = 0; c < cols; c++) {
          const normX = c / (cols - 1) - 0.5;
          const x = w * 0.5 + normX * w * (1.04 + depth * 0.36) + mouseX * (depth * 24);

          const wave1 = Math.sin(c * 0.17 + time * 1.15 + r * 0.22) * 20;
          const wave2 = Math.cos(c * 0.09 - time * 0.8 + r * 0.34) * 14;
          const ridge = Math.sin(c * 0.32 + r * 0.45) * 6;
          const elevation = (wave1 + wave2 + ridge) * perspective;

          const y = baseY - elevation;
          const crest = Math.max(0, Math.min(1, (elevation + 28) / 56));
          const edgeFade = 1 - Math.pow(Math.abs(normX) * 1.85, 2.2);
          const verticalFade = Math.sin(depth * Math.PI);
          const alpha = Math.max(
            0,
            Math.min(0.92, (0.2 + crest * 0.72) * Math.max(0.15, edgeFade) * (0.3 + verticalFade * 0.7))
          );

          if (alpha <= 0.03) continue;

          const radius = 0.8 + depth * 1.1 + crest * 0.85;
          const blue = Math.floor(215 + crest * 40);
          const green = Math.floor(115 + crest * 105);
          const red = Math.floor(22 + crest * 85);

          ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Soft bottom fade into #02040a
      const bottomFade = ctx.createLinearGradient(0, h * 0.7, 0, h);
      bottomFade.addColorStop(0, 'rgba(2, 4, 10, 0)');
      bottomFade.addColorStop(1, 'rgba(2, 4, 10, 0.96)');
      ctx.fillStyle = bottomFade;
      ctx.fillRect(0, h * 0.7, w, h * 0.3);

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div className="particle-wave-wrap" aria-hidden="true">
      <canvas ref={canvasRef} className="particle-wave-canvas" />
    </div>
  );
}
