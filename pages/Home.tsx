import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, Zap, Newspaper, Briefcase, GraduationCap, TrendingUp, Users, Clock, Award } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform, useInView } from 'framer-motion';

// --- 3D Canvas Background Component ---
const NetworkCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    // Configuration
    const particleCount = 100;
    const connectionDistance = 150;
    const rotationSpeed = 0.002;

    interface Particle {
      x: number;
      y: number;
      z: number;
      size: number;
      originalR: number; // Base radius for breathing effect
      offset: number; // Random offset for animation
      speed: number;
    }

    // Initialize particles in a sphere/cloud
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos((Math.random() * 2) - 1);
      const r = (Math.min(width, height) / 3) * (0.5 + Math.random() * 0.5); // Radius variations

      particles.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        size: Math.random() * 2 + 1,
        originalR: r,
        offset: Math.random() * 100,
        speed: 0.005 + Math.random() * 0.01
      });
    }

    let angle = 0;
    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Center of screen
      const cx = width / 2;
      const cy = height / 2;

      angle += rotationSpeed;
      time += 0.05;

      // Rotate and Project
      const projectedParticles = particles.map(p => {
        // "Breathing" effect - modify radius based on time
        const pulse = Math.sin(time * p.speed + p.offset) * 20; 
        // We recalculate x,y,z based on the original spherical coordinates logic implicitly 
        // But since we stored cartesian, let's just add the pulse vectorially or simply vibrate the point
        
        // Simpler approach: Rotate the existing point, but add a slight wobble
        const wobbleX = Math.sin(time * p.speed) * 5;
        const wobbleY = Math.cos(time * p.speed) * 5;

        // Rotation around Y axis
        const x1 = (p.x + wobbleX) * Math.cos(angle) - p.z * Math.sin(angle);
        const z1 = p.z * Math.cos(angle) + (p.x + wobbleX) * Math.sin(angle);
        const y1 = p.y + wobbleY;
        
        // Simple projection
        const scale = 400 / (400 + z1); // Perspective
        return {
          x: x1 * scale + cx,
          y: y1 * scale + cy,
          scale: scale,
          z: z1,
          size: p.size
        };
      });

      // Draw Connections
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.15)'; // Indigo low opacity
      ctx.lineWidth = 1;
      
      for (let i = 0; i < projectedParticles.length; i++) {
        for (let j = i + 1; j < projectedParticles.length; j++) {
          const p1 = projectedParticles[i];
          const p2 = projectedParticles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance * p1.scale) {
             ctx.beginPath();
             ctx.moveTo(p1.x, p1.y);
             ctx.lineTo(p2.x, p2.y);
             ctx.stroke();
          }
        }
      }

      // Draw Particles
      projectedParticles.forEach(p => {
        const alpha = Math.max(0.1, (p.scale - 0.2)); // Fade out back particles
        ctx.fillStyle = `rgba(79, 70, 229, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.scale, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />;
};

// --- CountUp Component ---
const CountUp = ({ to, suffix = "", duration = 2 }: { to: number, suffix?: string, duration?: number }) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = to;
      // frame duration ~16ms
      const totalFrames = Math.round(duration * 60);
      let frame = 0;

      const counter = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        // Ease out quart
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        
        const current = Math.round(end * easeProgress);
        
        setCount(current);

        if (frame === totalFrames) {
          clearInterval(counter);
        }
      }, 16);

      return () => clearInterval(counter);
    }
  }, [isInView, to, duration]);

  return <span ref={nodeRef}>{count}{suffix}</span>;
}

// --- 3D Tilt Card Component ---
const TiltCard: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 50 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 50 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Calculate percentage (-0.5 to 0.5)
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative ${className}`}
      whileHover={{ scale: 1.05 }}
    >
      <div style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </motion.div>
  );
};

const features = [
  { icon: <ShieldCheck className="w-8 h-8" />, title: "Verified Sources", desc: "Every piece of content is vetted by industry experts before publication." },
  { icon: <Zap className="w-8 h-8" />, title: "Real-time Updates", desc: "Get the latest tech news as it happens with our low-latency push system." },
  { icon: <Newspaper className="w-8 h-8" />, title: "Curated Content", desc: "A personalized feed tailored to your professional interests and goals." },
  { icon: <Briefcase className="w-8 h-8" />, title: "Tech Industry News", desc: "Stay ahead of the curve with deep dives into major tech shifts." },
  { icon: <GraduationCap className="w-8 h-8" />, title: "Education Resources", desc: "Access premium tutorials, whitepapers, and case studies." },
  { icon: <TrendingUp className="w-8 h-8" />, title: "Market Analysis", desc: "Data-driven insights to help you make informed decisions." },
];

export const Home: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thanks for signing up with ${email}! We'll keep you posted.`);
    setEmail('');
  };

  return (
    <div className="w-full bg-slate-50">
      
      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 to-indigo-50/50">
        
        {/* 3D Network Canvas Background */}
        <NetworkCanvas />

        <div className="max-w-7xl mx-auto relative z-10 px-4 sm:px-6 lg:px-8 py-24 text-center">
            
            {/* Glassmorphism Container */}
            <motion.div 
              className="bg-white/40 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-12 border border-white/50"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="inline-block py-1 px-3 rounded-full bg-indigo-100/80 text-indigo-700 text-sm font-semibold mb-6 border border-indigo-200">
                  Update Net v1.0 Alpha
                </span>
              </motion.div>

              <motion.h1 
                className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 drop-shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                The Future of <br className="hidden md:block"/>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 animate-gradient-x">
                   Verified Information
                </span>
              </motion.h1>
              
              <motion.p 
                className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Update-Net is under active development. Join the network of 
                verified tech insights, educational resources, and real-time market analysis.
              </motion.p>

              <motion.div 
                className="max-w-md mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <form onSubmit={handleSubscribe} className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative flex flex-col sm:flex-row gap-2 bg-white p-2 rounded-lg ring-1 ring-slate-900/5 shadow-lg">
                    <input
                      type="email"
                      placeholder="Enter your email for early access"
                      className="flex-1 px-4 py-3 rounded-md border-none focus:ring-0 text-slate-900 placeholder-slate-400 bg-transparent outline-none"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-md shadow-lg hover:bg-indigo-700 transition-colors"
                    >
                      Sign Up
                    </motion.button>
                  </div>
                </form>
                <p className="mt-4 text-sm text-slate-500">
                  🚀 Join 10k+ others on the waitlist.
                </p>
              </motion.div>
            </motion.div>
        </div>
      </section>

      {/* 3D Features Section */}
      <section id="features" className="py-24 bg-slate-50 relative z-10 overflow-hidden">
        {/* Decorative background circle */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-indigo-100 opacity-50 blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-widest text-indigo-600 uppercase">Features</h2>
            <h3 className="mt-2 text-4xl font-extrabold text-slate-900">
              Dimensional Data
            </h3>
            <p className="mt-4 text-xl text-slate-500 max-w-2xl mx-auto">
              Interact with a platform built for depth. Quality information requires a multi-faceted approach.
            </p>
          </div>

          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 perspective-1000">
            {features.map((feature, idx) => (
              <TiltCard 
                key={idx}
                className="bg-white rounded-2xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100 h-full flex flex-col items-start"
              >
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg transform translate-z-10">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed flex-grow">
                  {feature.desc}
                </p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section with CSS 3D Cube */}
      <section id="mission" className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-transparent to-slate-900"></div>
        
        {/* 3D Floating Cube Animation */}
        <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden lg:block opacity-30">
             <div className="relative w-32 h-32 animate-[spin_10s_linear_infinite]" style={{ transformStyle: 'preserve-3d' }}>
                 <div className="absolute w-32 h-32 border-2 border-indigo-500 bg-indigo-500/10" style={{ transform: 'rotateY(0deg) translateZ(64px)' }}></div>
                 <div className="absolute w-32 h-32 border-2 border-indigo-500 bg-indigo-500/10" style={{ transform: 'rotateY(90deg) translateZ(64px)' }}></div>
                 <div className="absolute w-32 h-32 border-2 border-indigo-500 bg-indigo-500/10" style={{ transform: 'rotateY(180deg) translateZ(64px)' }}></div>
                 <div className="absolute w-32 h-32 border-2 border-indigo-500 bg-indigo-500/10" style={{ transform: 'rotateY(-90deg) translateZ(64px)' }}></div>
                 <div className="absolute w-32 h-32 border-2 border-indigo-500 bg-indigo-500/10" style={{ transform: 'rotateX(90deg) translateZ(64px)' }}></div>
                 <div className="absolute w-32 h-32 border-2 border-indigo-500 bg-indigo-500/10" style={{ transform: 'rotateX(-90deg) translateZ(64px)' }}></div>
             </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Award className="w-20 h-20 text-indigo-400 mx-auto mb-8 filter drop-shadow-[0_0_15px_rgba(129,140,248,0.5)]" />
          </motion.div>
          <blockquote className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">
            “Making Quality Information Accessible to Everyone”
          </blockquote>
          <p className="mt-8 text-2xl text-indigo-200 font-light">
            We believe in a world where the truth is free, fast, and verified.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-20 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              { icon: <Users className="w-8 h-8"/>, val: 10, suffix: "k+", label: "Beta Signups" },
              { icon: <ShieldCheck className="w-8 h-8"/>, val: 50, suffix: "+", label: "Expert Contributors" },
              { icon: <Clock className="w-8 h-8"/>, val: 24, suffix: "/7", label: "Content Updates" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                className="p-8 rounded-2xl bg-slate-50 hover:bg-indigo-50 transition-colors duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="flex justify-center mb-4 text-indigo-600">
                  {stat.icon}
                </div>
                <div className="text-5xl font-extrabold text-slate-900 mb-2">
                  <CountUp to={stat.val} suffix={stat.suffix} />
                </div>
                <div className="text-lg text-slate-500 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};