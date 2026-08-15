import React, { useEffect, useRef } from 'react';

export default function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const colors = ['#4f8ef7', '#8b5cf6', '#06b6d4', '#f59e0b', '#10b981'];

    // 1. Stars (background ambient dots)
    const starCount = Math.min(Math.floor(window.innerWidth / 10), 160);
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.3 + 0.3,
      vy: -(Math.random() * 0.2 + 0.05),
      opacity: Math.random() * 0.6 + 0.15,
      delta: (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 0.01 + 0.004),
    }));

    // 2. Floating Cyber Geometric Squares
    const squareCount = Math.min(Math.floor(window.innerWidth / 55), 25);
    const squares = Array.from({ length: squareCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      opacity: Math.random() * 0.35 + 0.08,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.015,
    }));

    let scrollY = 0;
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const parallax = scrollY * 0.08;

      // Draw stars
      stars.forEach((star) => {
        star.y += star.vy;
        star.opacity += star.delta;
        if (star.opacity > 0.8 || star.opacity < 0.1) star.delta *= -1;
        if (star.y + parallax < 0) star.y = height + parallax;

        const renderY = ((star.y + parallax) % (height + 20)) - 10;
        ctx.beginPath();
        ctx.arc(star.x, renderY, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();
      });

      // Draw squares
      squares.forEach((sq) => {
        sq.x += sq.vx;
        sq.y += sq.vy;
        sq.rotation += sq.vRot;

        if (sq.x < -20) sq.x = width + 20;
        if (sq.x > width + 20) sq.x = -20;
        if (sq.y < -20) sq.y = height + 20;
        if (sq.y > height + 20) sq.y = -20;

        ctx.save();
        ctx.translate(sq.x, sq.y + parallax * 0.04);
        ctx.rotate(sq.rotation);
        ctx.strokeStyle = sq.color;
        ctx.globalAlpha = sq.opacity;
        ctx.lineWidth = 1;
        ctx.strokeRect(-sq.size / 2, -sq.size / 2, sq.size, sq.size);
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.9 }}
    />
  );
}
