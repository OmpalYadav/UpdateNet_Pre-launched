import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'framer-motion';

// --- 3D Geometry Canvas ---
const GeometryCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    // 3D Shapes Definition
    // Simple vertices for a cube centered at 0,0,0
    const cubeVertices = [
        {x: -1, y: -1, z: -1}, {x: 1, y: -1, z: -1}, {x: 1, y: 1, z: -1}, {x: -1, y: 1, z: -1},
        {x: -1, y: -1, z: 1}, {x: 1, y: -1, z: 1}, {x: 1, y: 1, z: 1}, {x: -1, y: 1, z: 1},
    ];
    
    // Edges connecting vertices
    const cubeEdges = [
        [0,1], [1,2], [2,3], [3,0], // back face
        [4,5], [5,6], [6,7], [7,4], // front face
        [0,4], [1,5], [2,6], [3,7]  // connecting lines
    ];

    interface Shape {
        x: number;
        y: number;
        z: number;
        rx: number;
        ry: number;
        rz: number;
        scale: number;
        speedX: number;
        speedY: number;
        color: string;
    }

    const shapes: Shape[] = [];
    for(let i=0; i<15; i++) {
        shapes.push({
            x: (Math.random() - 0.5) * width,
            y: (Math.random() - 0.5) * height,
            z: Math.random() * 500 + 100,
            rx: Math.random() * Math.PI,
            ry: Math.random() * Math.PI,
            rz: Math.random() * Math.PI,
            scale: Math.random() * 30 + 20,
            speedX: Math.random() * 0.02 - 0.01,
            speedY: Math.random() * 0.02 - 0.01,
            color: `rgba(${Math.floor(Math.random()*100 + 100)}, ${Math.floor(Math.random()*100 + 100)}, 255, 0.4)`
        });
    }

    let mouseX = 0;
    let mouseY = 0;

    const animate = () => {
        ctx.clearRect(0, 0, width, height);
        const cx = width / 2;
        const cy = height / 2;

        shapes.forEach(shape => {
            // Rotate shape
            shape.rx += 0.01;
            shape.ry += 0.01 + (mouseX * 0.0001);
            
            // Project and draw
            ctx.strokeStyle = shape.color;
            ctx.lineWidth = 1.5;
            ctx.beginPath();

            const projectedVertices = cubeVertices.map(v => {
                // Rotate
                let x = v.x; let y = v.y; let z = v.z;
                
                // Rotate X
                let y1 = y * Math.cos(shape.rx) - z * Math.sin(shape.rx);
                let z1 = z * Math.cos(shape.rx) + y * Math.sin(shape.rx);
                y = y1; z = z1;

                // Rotate Y
                let x1 = x * Math.cos(shape.ry) - z * Math.sin(shape.ry);
                z1 = z * Math.cos(shape.ry) + x * Math.sin(shape.ry);
                x = x1; z = z1;

                // Scale and Translate to world position
                let wx = x * shape.scale + shape.x;
                let wy = y * shape.scale + shape.y;
                let wz = z * shape.scale + shape.z;

                // Project
                let scale = 600 / (600 + wz);
                return {
                    x: wx * scale + cx,
                    y: wy * scale + cy
                };
            });

            cubeEdges.forEach(edge => {
                const v1 = projectedVertices[edge[0]];
                const v2 = projectedVertices[edge[1]];
                ctx.moveTo(v1.x, v1.y);
                ctx.lineTo(v2.x, v2.y);
            });
            ctx.stroke();

            // Float movement
            shape.x += shape.speedX * 10;
            shape.y += shape.speedY * 10;
            
            // Boundary wrap
            if(shape.x > width/2) shape.x = -width/2;
            if(shape.x < -width/2) shape.x = width/2;
            if(shape.y > height/2) shape.y = -height/2;
            if(shape.y < -height/2) shape.y = height/2;
        });

        requestAnimationFrame(animate);
    }

    const handleMouseMove = (e: MouseEvent) => {
        mouseX = e.clientX - width/2;
        mouseY = e.clientY - height/2;
    }
    
    const handleResize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    animate();

    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
    }
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none opacity-40" />;
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent! We'll get back to you soon.");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="bg-slate-900 min-h-screen relative overflow-hidden">
      
      {/* 3D Geometry Background */}
      <GeometryCanvas />
      
      {/* Radial Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-slate-900/80 to-slate-900 pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl font-extrabold text-white mb-6 leading-tight">
              Let's Build the <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Future Together</span>
            </h1>
            <p className="text-lg text-slate-400 mb-12 max-w-lg">
              Have questions about the beta? Want to contribute to the open verification protocol? We'd love to hear from you.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center space-x-6 group">
                <div className="bg-white/5 backdrop-blur-lg p-4 rounded-2xl text-indigo-400 border border-white/10 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="text-white font-semibold">Email Us</h3>
                    <span className="text-slate-400">ompalyadav.dev@2235</span>
                </div>
              </div>
              <div className="flex items-center space-x-6 group">
                <div className="bg-white/5 backdrop-blur-lg p-4 rounded-2xl text-indigo-400 border border-white/10 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="text-white font-semibold">Call Us</h3>
                    <span className="text-slate-400">+1 (555) 123-4567</span>
                </div>
              </div>
              <div className="flex items-center space-x-6 group">
                <div className="bg-white/5 backdrop-blur-lg p-4 rounded-2xl text-indigo-400 border border-white/10 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="text-white font-semibold">Visit Us</h3>
                    <span className="text-slate-400">Kamala Nagar, Agra, Uttar Pradesh</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8 }}
            className="perspective-1000"
          >
            <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl -ml-16 -mb-16"></div>

                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                    <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    placeholder="John Doe"
                    />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                    <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    placeholder="john@example.com"
                    />
                </div>
                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                    <textarea
                    name="message"
                    id="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    placeholder="Tell us about your project..."
                    />
                </div>
                <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(99, 102, 241, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 px-6 rounded-xl font-bold hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg flex items-center justify-center gap-2"
                >
                    <Send className="w-5 h-5" />
                    Send Message
                </motion.button>
                </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};