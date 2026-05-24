import React, { useEffect, useRef } from 'react';
import { ArrowDown, Mail, Briefcase } from 'lucide-react';

export const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    // 3D Nodes array
    interface Node3D {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      radius: number;
    }

    const nodes: Node3D[] = [];
    const nodeCount = 45;
    const connectionDistance = 110;

    // Generate random 3D points in a sphere/box
    for (let i = 0; i < nodeCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 100 + Math.random() * 100; // radius between 100 and 200

      nodes.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        vz: (Math.random() - 0.5) * 0.5,
        radius: 2 + Math.random() * 3,
      });
    }

    // Rotation angles
    let angleY = 0.002;
    let angleX = 0.001;

    // Track mouse to bias rotation
    let targetRotationSpeedY = 0.002;
    let targetRotationSpeedX = 0.001;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - width / 2;
      const y = e.clientY - rect.top - height / 2;
      targetRotationSpeedY = (x / width) * 0.015;
      targetRotationSpeedX = (y / height) * 0.015;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    // Main animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Interpolate rotation speed toward mouse target
      angleY += (targetRotationSpeedY - angleY) * 0.05;
      angleX += (targetRotationSpeedX - angleX) * 0.05;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Rotate and project nodes
      const projectedNodes = nodes.map((node) => {
        // Slow self movements
        node.x += node.vx;
        node.y += node.vy;
        node.z += node.vz;

        // Keep inside boundary sphere
        const d = Math.sqrt(node.x * node.x + node.y * node.y + node.z * node.z);
        if (d > 220) {
          node.vx *= -1;
          node.vy *= -1;
          node.vz *= -1;
        }

        // Rotate Y
        let x1 = node.x * cosY - node.z * sinY;
        let z1 = node.z * cosY + node.x * sinY;

        // Rotate X
        let y2 = node.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + node.y * sinX;

        // Perspective projection
        const fov = 350;
        const perspective = fov / (fov + z2);
        
        return {
          x: x1 * perspective + width / 2,
          y: y2 * perspective + height / 2,
          z: z2,
          radius: node.radius * perspective,
        };
      });

      // Draw lines first (so they are behind the points)
      for (let i = 0; i < projectedNodes.length; i++) {
        const p1 = projectedNodes[i];
        for (let j = i + 1; j < projectedNodes.length; j++) {
          const p2 = projectedNodes[j];
          const dist = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.25;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            
            // Core connection styling matching theme colors
            const gradient = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
            gradient.addColorStop(0, `rgba(167, 139, 250, ${alpha})`); // Lavender Accent
            gradient.addColorStop(1, `rgba(230, 168, 91, ${alpha})`); // Amber Accent
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      projectedNodes.forEach((p) => {
        // Deep depth mapping opacity
        const opacity = Math.max(0.2, (350 - p.z) / 450);
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, p.radius), 0, Math.PI * 2);
        
        // Depth coloring
        if (p.z > 0) {
          ctx.fillStyle = `rgba(167, 139, 250, ${opacity})`; // Lavender back
        } else {
          ctx.fillStyle = `rgba(230, 168, 91, ${opacity})`; // Amber front
        }
        ctx.fill();
        
        // Spotlight glow for close particles
        if (p.z < -50) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = '#E6A85B';
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.5, p.radius * 0.5), 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
          ctx.fill();
          ctx.shadowBlur = 0; // reset
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-between pt-24 md:pt-32 pb-12 relative px-6 md:px-12 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Glow Blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blob-gradient-1 pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-[500px] h-[500px] rounded-full blob-gradient-2 pointer-events-none" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(248,248,246,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(248,248,246,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto relative z-10">
        
        {/* Left Side Content */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-8 text-left animate-fade-up">
          <div className="inline-flex items-center space-x-2">
            <span className="h-[1px] w-8 bg-amber-warm" />
            <span className="font-jakarta text-xs tracking-[0.3em] font-semibold text-amber-warm uppercase">
              Sanket Sharma
            </span>
          </div>

          <h1 className="font-sora font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white-off leading-[1.1] tracking-tight">
            Building <span className="text-gradient-amber">intelligent</span> systems, turning ideas into <span className="text-gradient-lavender">products</span>.
          </h1>

          <p className="font-inter text-base sm:text-lg text-gray-muted leading-relaxed max-w-2xl">
            AI/ML student at Galgotias University focused on creating useful, scalable and visually polished digital experiences through machine learning, modern web technologies and experimentation.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              id="hero-btn-projects"
              onClick={() => handleScrollTo('projects')}
              className="flex items-center space-x-2 font-jakarta text-xs tracking-widest uppercase font-semibold px-6 py-3.5 rounded-lg bg-amber-warm text-navy-deep hover:bg-white-off hover:text-navy-deep active:scale-95 transition-all duration-200"
            >
              <Briefcase size={14} />
              <span>View Projects</span>
            </button>
            <button
              id="hero-btn-contact"
              onClick={() => handleScrollTo('contact')}
              className="flex items-center space-x-2 font-jakarta text-xs tracking-widest uppercase font-semibold px-6 py-3.5 rounded-lg border border-white-off/15 hover:border-amber-warm/30 hover:bg-white-off/5 active:scale-95 transition-all duration-200"
            >
              <Mail size={14} />
              <span>Contact Me</span>
            </button>
          </div>
        </div>

        {/* Right Side Interactive Neural Network */}
        <div className="lg:col-span-5 flex justify-center items-center relative h-[300px] sm:h-[400px] lg:h-[500px] w-full">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[280px] h-[280px] rounded-full border border-white-off/5 animate-spin-slow opacity-25" />
            <div className="w-[340px] h-[340px] rounded-full border border-dashed border-white-off/5 animate-spin-slow opacity-15" />
          </div>
          <canvas
            ref={canvasRef}
            className="w-full h-full cursor-pointer relative z-10 select-none"
            title="Interact to rotate neural network"
          />
        </div>
      </div>

      {/* Stats row below Hero */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 border-t border-white-off/5 pt-8 mt-12 relative z-10">
        <div className="flex flex-col space-y-1">
          <span className="font-sora text-3xl font-bold text-amber-warm">01+</span>
          <span className="font-jakarta text-xs tracking-widest uppercase text-gray-muted">Years Building</span>
        </div>
        <div className="flex flex-col space-y-1">
          <span className="font-sora text-3xl font-bold text-lavender-soft">10+</span>
          <span className="font-jakarta text-xs tracking-widest uppercase text-gray-muted">Projects Built</span>
        </div>
        <div className="flex flex-col space-y-1">
          <span className="font-sora text-3xl font-bold text-white-off">AI/ML</span>
          <span className="font-jakarta text-xs tracking-widest uppercase text-gray-muted">Focused</span>
        </div>
        <div className="flex flex-col space-y-1">
          <span className="font-sora text-3xl font-bold text-amber-warm">∞</span>
          <span className="font-jakarta text-xs tracking-widest uppercase text-gray-muted">Curiosity</span>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="hidden lg:flex justify-center mt-6">
        <button
          onClick={() => handleScrollTo('about')}
          className="flex flex-col items-center text-gray-muted hover:text-amber-warm transition-colors space-y-1.5 animate-bounce"
        >
          <span className="font-jakarta text-[9px] tracking-[0.25em] uppercase font-semibold">Scroll</span>
          <ArrowDown size={12} />
        </button>
      </div>
    </section>
  );
};
export default Hero;
