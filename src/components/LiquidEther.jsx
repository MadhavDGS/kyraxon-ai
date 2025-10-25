import { useEffect, useRef } from 'react';

const LiquidEther = ({
  colors = ['#5227FF', '#FF9FFC', '#B19EEF'],
  mouseForce = 20,
  cursorSize = 100,
  isViscous = false,
  viscous = 30,
  iterationsViscous = 32,
  iterationsPoisson = 32,
  resolution = 0.5,
  isBounce = false,
  autoDemo = true,
  autoSpeed = 0.5,
  autoIntensity = 2.2,
  takeoverDuration = 0.25,
  autoResumeDelay = 3000,
  autoRampDuration = 0.6,
}) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width, height;
    let mouseX = 0;
    let mouseY = 0;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let isMouseActive = false;
    let autoTime = 0;

    const resize = () => {
      width = container.offsetWidth;
      height = container.offsetHeight;
      canvas.width = width * resolution;
      canvas.height = height * resolution;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      prevMouseX = mouseX;
      prevMouseY = mouseY;
      mouseX = ((e.clientX - rect.left) / width) * canvas.width;
      mouseY = ((e.clientY - rect.top) / height) * canvas.height;
      isMouseActive = true;
    };

    const handleMouseLeave = () => {
      isMouseActive = false;
    };

    const animate = () => {
      ctx.fillStyle = 'rgba(10, 14, 23, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (autoDemo && !isMouseActive) {
        autoTime += autoSpeed * 0.016;
        const x = (Math.sin(autoTime) * 0.5 + 0.5) * canvas.width;
        const y = (Math.cos(autoTime * 1.3) * 0.5 + 0.5) * canvas.height;

        colors.forEach((color, i) => {
          const offset = (i / colors.length) * Math.PI * 2;
          const radius = cursorSize * autoIntensity;
          const px = x + Math.cos(autoTime + offset) * radius;
          const py = y + Math.sin(autoTime + offset) * radius;

          const gradient = ctx.createRadialGradient(px, py, 0, px, py, radius);
          gradient.addColorStop(0, color + 'AA');
          gradient.addColorStop(1, color + '00');
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        });
      } else if (isMouseActive) {
        const dx = mouseX - prevMouseX;
        const dy = mouseY - prevMouseY;
        const force = Math.min(Math.sqrt(dx * dx + dy * dy) * mouseForce, 100);

        colors.forEach((color, i) => {
          const angle = (i / colors.length) * Math.PI * 2;
          const offsetX = Math.cos(angle) * force;
          const offsetY = Math.sin(angle) * force;

          const gradient = ctx.createRadialGradient(
            mouseX + offsetX,
            mouseY + offsetY,
            0,
            mouseX + offsetX,
            mouseY + offsetY,
            cursorSize
          );
          gradient.addColorStop(0, color + 'CC');
          gradient.addColorStop(1, color + '00');
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        });
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [colors, mouseForce, cursorSize, autoDemo, autoSpeed, autoIntensity, resolution]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.6 }}
      />
    </div>
  );
};

export default LiquidEther;
