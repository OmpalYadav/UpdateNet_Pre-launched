import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const posts = [
  { 
    id: 1, 
    title: "The Future of AI in 2025", 
    desc: "How generative models are reshaping software development.", 
    category: "Tech", 
    date: "Oct 12, 2025",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=60"
  },
  { 
    id: 2, 
    title: "Cybersecurity Best Practices", 
    desc: "Protecting your digital assets in an interconnected world.", 
    category: "Security", 
    date: "Oct 10, 2025",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=60"
  },
  { 
    id: 3, 
    title: "Remote Work Trends", 
    desc: "Why hybrid models are here to stay.", 
    category: "Work", 
    date: "Oct 08, 2025",
    image: "https://images.unsplash.com/photo-1593642632823-8f78536788c6?w=800&auto=format&fit=crop&q=60"
  },
  { 
    id: 4, 
    title: "Green Tech Innovations", 
    desc: "Sustainable energy solutions for modern data centers.", 
    category: "Environment", 
    date: "Oct 05, 2025",
    image: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b0?w=800&auto=format&fit=crop&q=60"
  },
];

export const Blog: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-extrabold text-slate-900">Latest Updates</h1>
            <p className="mt-4 text-slate-600 text-lg">Insights from our team and community.</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {posts.map((post, idx) => (
            <div key={post.id} className="group perspective-1000">
                <motion.div 
                  className="bg-white rounded-2xl shadow-lg border border-slate-100 h-full flex flex-col relative transform-style-3d transition-transform duration-500"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ rotateX: 5, rotateY: 5, z: 50 }}
                >
                  {/* Floating Image Layer */}
                  <div className="h-48 rounded-t-2xl overflow-hidden relative transform-style-3d group-hover:translate-z-10 transition-transform duration-500 ease-out">
                     <div className="absolute inset-0 bg-indigo-900/10 group-hover:bg-transparent transition-colors z-10"></div>
                     <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                     />
                     <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full z-20 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4 text-indigo-600" />
                     </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col transform-style-3d group-hover:translate-z-5 transition-transform duration-500">
                    <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                      <span className="text-indigo-600">{post.category}</span>
                      <span>{post.date}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">{post.title}</h3>
                    <p className="text-sm text-slate-600 mb-6 flex-1 leading-relaxed">{post.desc}</p>
                    
                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center text-sm font-bold text-indigo-600 group-hover:translate-x-2 transition-transform">
                        Read Article
                    </div>
                  </div>
                </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};