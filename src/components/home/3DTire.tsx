import { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const TireViewer = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });

  // Cumulative rotation and scale values
  const rotX = useMotionValue(15);
  const rotY = useMotionValue(-25);
  const scale = useMotionValue(1);

  // Smoothed with springs for a premium feel
  const springRotX = useSpring(rotX, { stiffness: 80, damping: 20 });
  const springRotY = useSpring(rotY, { stiffness: 80, damping: 20 });
  const springScale = useSpring(scale, { stiffness: 100, damping: 30 });

  // Auto-rotate when not dragging
  const autoRotateRef = useRef<number | null>(null);
  const [isUserInteracting, setIsUserInteracting] = useState(false);

  useEffect(() => {
    if (isUserInteracting) {
      if (autoRotateRef.current) cancelAnimationFrame(autoRotateRef.current);
      return;
    }

    let frame: number;
    const animate = () => {
      rotY.set(rotY.get() + 0.15);
      frame = requestAnimationFrame(animate);
    };
    // Start auto-rotation after 2 seconds of no interaction
    const timeout = setTimeout(() => {
      frame = requestAnimationFrame(animate);
    }, 2000);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(frame);
    };
  }, [isUserInteracting, rotY]);

  // Zoom handler
  const onWheel = useCallback((e: React.WheelEvent) => {
    // Zoom in/out with clamping
    const newScale = scale.get() - e.deltaY * 0.001;
    scale.set(Math.min(Math.max(newScale, 0.8), 1.6));
  }, [scale]);

  // Pointer handlers for 360° drag
  const onPointerDown = useCallback((e: React.PointerEvent) => {
    isDragging.current = true;
    lastPos.current = { x: e.clientX, y: e.clientY };
    setIsUserInteracting(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging.current) return;
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      rotY.set(rotY.get() + dx * 0.5);
      rotX.set(rotX.get() + dy * 0.5);
      lastPos.current = { x: e.clientX, y: e.clientY };
    },
    [rotX, rotY]
  );

  const onPointerUp = useCallback(() => {
    isDragging.current = false;
    // Resume auto-rotation after 3 seconds
    setTimeout(() => {
      if (!isDragging.current) setIsUserInteracting(false);
    }, 3000);
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex items-center justify-center select-none touch-none"
      style={{ perspective: '1000px' }}
    >
      {/* Decorative rotating circles */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
        className="absolute w-[420px] h-[420px] lg:w-[550px] lg:h-[550px] border border-dashed border-white/3 rounded-full pointer-events-none"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 35, ease: 'linear' }}
        className="absolute w-[500px] h-[500px] lg:w-[650px] lg:h-[650px] border border-white/1.5 rounded-full pointer-events-none"
      />

      {/* Ambient glow */}
      <div className="absolute w-[250px] h-[250px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Interactive 3D tire container */}
      <motion.div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        className="relative cursor-grab active:cursor-grabbing z-10"
        style={{
          rotateX: springRotX,
          rotateY: springRotY,
          scale: springScale,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Shadow */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[60%] h-[20px] bg-black/40 rounded-[50%] blur-xl" />

        {/* Main tire image */}
        <img
          src="/images/maxxis-hero-removebg-preview.png"
          alt="Maxxis Supermaxx ST Motorcycle Tire - Interactive View"
          className="w-[280px] h-[280px] md:w-[360px] md:h-[360px] lg:w-[480px] lg:h-[480px] object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
          draggable={false}
        />
      </motion.div>

      {/* Drag instruction */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-muted-foreground pointer-events-none"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 9l-3 3 3 3" /><path d="M9 5l3-3 3 3" /><path d="M15 19l-3 3-3-3" /><path d="M19 9l3 3-3 3" />
          <line x1="2" y1="12" x2="22" y2="12" /><line x1="12" y1="2" x2="12" y2="22" />
        </svg>
        <span className="text-[9px] uppercase tracking-[0.2em] font-bold">Drag to Rotate 360°</span>
      </motion.div>
    </div>
  );
};

export default TireViewer;
