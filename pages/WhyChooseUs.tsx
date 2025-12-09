import React from 'react';
import { CheckCircle, Shield, Clock, TrendingUp, Cpu, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const benefits = [
  { icon: <Shield className="w-6 h-6"/>, title: "Verified Content", desc: "Rigorous fact-checking process for all articles." },
  { icon: <Clock className="w-6 h-6"/>, title: "Real-Time Updates", desc: "Live streaming data for markets and breaking news." },
  { icon: <TrendingUp className="w-6 h-6"/>, title: "Career Resources", desc: "Job boards and skill-gap analysis tools." },
  { icon: <Cpu className="w-6 h-6"/>, title: "Personalized Feed", desc: "AI-driven content matching your interests." },
  { icon: <CheckCircle className="w-6 h-6"/>, title: "Academic Dashboard", desc: "Tools for students and researchers." },
  { icon: <Lock className="w-6 h-6"/>, title: "Privacy First", desc: "No tracking, no data selling. Your privacy is paramount." },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Decorative Background Blob */}
        <motion.div 
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-100/50 rounded-full blur-3xl pointer-events-none -z-10"
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 10, repeat: Infinity }}
        />

        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-indigo-600 font-bold tracking-wider uppercase text-sm mb-2">Our Promise</h2>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Update-Net?</span>
            </h1>
            <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              We are redefining how you consume professional information in a noisy digital world through technology and integrity.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div 
              key={idx}
              className="bg-white p-8 rounded-2xl shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] border border-slate-100 group hover:border-indigo-100 transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -10, boxShadow: "0 20px 40px -10px rgba(79, 70, 229, 0.1)" }}
            >
              <div className="p-4 bg-indigo-50 rounded-2xl w-fit mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                {React.cloneElement(benefit.icon as React.ReactElement<any>, { className: "w-8 h-8" })}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">{benefit.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {benefit.desc}
              </p>
            </motion.div>
          ))}
        </div>
        
        {/* Bottom CTA */}
        <motion.div 
            className="mt-20 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
        >
            <div className="inline-block p-1 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500">
                <button className="px-8 py-3 bg-white text-slate-900 rounded-full font-bold hover:bg-slate-50 transition-colors">
                    Start Your Journey Today
                </button>
            </div>
        </motion.div>
      </div>
    </div>
  );
};